'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// IATA -> [lat, lon]
const COORDS = {
  NKC: [18.0986, -15.9697],
  CDG: [49.0097, 2.5479], ORY: [48.7233, 2.3794],
  CMN: [33.3675, -7.5898], DKR: [14.7397, -17.4902],
  IST: [41.2753, 28.7519], DXB: [25.2532, 55.3657],
  ATH: [37.9364, 23.9445], MAD: [40.4983, -3.5676],
  TUN: [36.851, 10.2272], ALG: [36.6910, 3.2154],
  RUH: [24.9576, 46.6988], JED: [21.6796, 39.1565],
  BKO: [12.5335, -7.9499], NDB: [20.9300, -17.0286],
  LHR: [51.4700, -0.4543], LGW: [51.1481, -0.1903],
  FCO: [41.8003, 12.2389], BCN: [41.2974, 2.0833],
  AMS: [52.3105, 4.7683], FRA: [50.0379, 8.5622],
  LOS: [6.5774, 3.3214], ABV: [9.0068, 7.2632],
  CAI: [30.1219, 31.4056], DOH: [25.2731, 51.6080],
  IAD: [38.9531, -77.4565], JFK: [40.6413, -73.7781],
};

function latLonToVec3(lat, lon, r) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

function getCoord(code) {
  if (COORDS[code]) return COORDS[code];
  const seed = (code || 'XXX').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return [(seed % 80) - 40, ((seed * 13) % 360) - 180];
}

export default function Globe3D({ origin = 'NKC', dest = 'CDG', height = 480 }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = height;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 200);
    camera.position.set(0, 0.6, 8.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    // Starfield background
    const starGeo = new THREE.BufferGeometry();
    const starCount = 1400;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 60 + Math.random() * 40;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(p) * Math.cos(t);
      starPos[i * 3 + 1] = r * Math.cos(p);
      starPos[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.06, sizeAttenuation: true, transparent: true, opacity: 0.85 }));
    scene.add(stars);

    const RADIUS = 2.2;

    // Earth — day texture + bump + specular for water
    const loader = new THREE.TextureLoader();
    loader.crossOrigin = 'anonymous';
    const day = loader.load('https://unpkg.com/three-globe@2.31.1/example/img/earth-blue-marble.jpg');
    day.colorSpace = THREE.SRGBColorSpace;
    const bump = loader.load('https://unpkg.com/three-globe@2.31.1/example/img/earth-topology.png');

    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS, 128, 128),
      new THREE.MeshPhongMaterial({
        map: day,
        bumpMap: bump,
        bumpScale: 0.04,
        specular: new THREE.Color(0x223855),
        shininess: 12,
      })
    );

    // Cloud shell
    const cloudTex = loader.load('https://unpkg.com/three-globe@2.31.1/example/img/fair_clouds_4k.png');
    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS * 1.012, 96, 96),
      new THREE.MeshPhongMaterial({ map: cloudTex, transparent: true, opacity: 0.42, depthWrite: false })
    );

    // Atmosphere
    const atm = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS * 1.07, 64, 64),
      new THREE.ShaderMaterial({
        vertexShader: `varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec3 vN;void main(){float i=pow(.62-dot(vN,vec3(0.,0.,1.)),2.6);gl_FragColor=vec4(.78,.57,.16,1.)*i;}`,
        blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true,
      })
    );
    scene.add(atm);

    // Globe group (rotates as one)
    const globe = new THREE.Group();
    globe.add(earth);
    globe.add(clouds);
    scene.add(globe);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const sun = new THREE.DirectionalLight(0xffffff, 1.2);
    sun.position.set(6, 3, 5);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0xC8922A, 0.55);
    rim.position.set(-5, -1, -4);
    scene.add(rim);

    // Pin + arc data
    const [lat1, lon1] = getCoord(origin);
    const [lat2, lon2] = getCoord(dest);
    const p1 = latLonToVec3(lat1, lon1, RADIUS);
    const p2 = latLonToVec3(lat2, lon2, RADIUS);

    const halos = [];
    function addPin(pos, color) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 24, 24), new THREE.MeshBasicMaterial({ color }));
      dot.position.copy(pos.clone().multiplyScalar(1.012));
      globe.add(dot);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.07, 0.09, 48), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
      ring.position.copy(pos.clone().multiplyScalar(1.014));
      ring.lookAt(0, 0, 0);
      globe.add(ring);
      const halo = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 24), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.18 }));
      halo.position.copy(pos.clone().multiplyScalar(1.012));
      globe.add(halo);
      halos.push(halo);
    }
    addPin(p1, 0xE0B255);
    addPin(p2, 0xF4D58A);

    // Great-circle arc as TubeGeometry for thickness
    const mid = p1.clone().add(p2).multiplyScalar(0.5);
    const dist = p1.distanceTo(p2);
    const lift = RADIUS + Math.min(1.6, dist * 0.62);
    mid.normalize().multiplyScalar(lift);
    const curve = new THREE.QuadraticBezierCurve3(p1.clone().multiplyScalar(1.005), mid, p2.clone().multiplyScalar(1.005));
    const tubeGeo = new THREE.TubeGeometry(curve, 90, 0.012, 8, false);
    const arc = new THREE.Mesh(tubeGeo, new THREE.MeshBasicMaterial({ color: 0xE0B255, transparent: true, opacity: 0.95 }));
    globe.add(arc);

    // Soft glow line behind tube
    const glowPts = curve.getPoints(90);
    const glowGeo = new THREE.BufferGeometry().setFromPoints(glowPts);
    const glow = new THREE.Line(glowGeo, new THREE.LineBasicMaterial({ color: 0xF4D58A, transparent: true, opacity: 0.35 }));
    globe.add(glow);

    // Plane sprite oriented along arc tangent
    const cv = document.createElement('canvas');
    cv.width = 96; cv.height = 96;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.beginPath(); ctx.arc(48, 48, 36, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#06111F';
    ctx.font = 'bold 52px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('✈', 48, 54);
    const planeTex = new THREE.CanvasTexture(cv);
    const plane = new THREE.Sprite(new THREE.SpriteMaterial({ map: planeTex, depthTest: false }));
    plane.scale.set(0.22, 0.22, 0.22);
    plane.renderOrder = 5;
    globe.add(plane);

    // Initial orient: face arc midpoint
    const focal = p1.clone().add(p2).multiplyScalar(0.5).normalize();
    const targetQuat = new THREE.Quaternion().setFromUnitVectors(focal, new THREE.Vector3(0, 0.18, 1).normalize());
    globe.quaternion.copy(targetQuat);

    // Drag-to-rotate
    let isDown = false, lastX = 0, lastY = 0;
    let userDX = 0, userDY = 0;
    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    const onDown = (e) => { isDown = true; dom.style.cursor = 'grabbing'; lastX = (e.touches ? e.touches[0].clientX : e.clientX); lastY = (e.touches ? e.touches[0].clientY : e.clientY); };
    const onMove = (e) => {
      if (!isDown) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      const y = e.touches ? e.touches[0].clientY : e.clientY;
      userDX += (x - lastX) * 0.005;
      userDY += (y - lastY) * 0.005;
      userDY = Math.max(-1.1, Math.min(1.1, userDY));
      lastX = x; lastY = y;
    };
    const onUp = () => { isDown = false; dom.style.cursor = 'grab'; };
    dom.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    dom.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);

    let t = 0;
    let frame = 0;
    let stopped = false;
    const clock = new THREE.Clock();

    function animate() {
      if (stopped) return;
      const dt = clock.getDelta();
      // auto rotation + user drag offset
      globe.rotation.y += dt * 0.06 + (isDown ? 0 : 0);
      globe.rotation.y += userDX; userDX = 0;
      globe.rotation.x += userDY; userDY = 0;
      globe.rotation.x = Math.max(-0.8, Math.min(0.8, globe.rotation.x));
      // clouds slightly faster
      clouds.rotation.y += dt * 0.012;

      // plane traverse
      t += dt * 0.1;
      if (t > 1) t = 0;
      const pos = curve.getPoint(t);
      plane.position.copy(pos);

      // pulse halos
      const s = 1 + Math.sin(performance.now() * 0.003) * 0.18;
      halos.forEach(h => h.scale.setScalar(s));

      // gentle starfield drift
      stars.rotation.y += dt * 0.005;

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    }
    animate();

    const onResize = () => {
      const w = mount.clientWidth;
      camera.aspect = w / H;
      camera.updateProjectionMatrix();
      renderer.setSize(w, H);
    };
    window.addEventListener('resize', onResize);

    const onVis = () => {
      if (document.hidden) { stopped = true; cancelAnimationFrame(frame); }
      else if (stopped) { stopped = false; clock.start(); animate(); }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      dom.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      dom.removeEventListener('touchstart', onDown);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
      renderer.dispose();
      day.dispose(); bump.dispose(); cloudTex.dispose(); planeTex.dispose();
      tubeGeo.dispose(); glowGeo.dispose(); starGeo.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
  }, [origin, dest, height]);

  return <div ref={mountRef} className="globe3d-mount" style={{ width: '100%', height }} aria-hidden />;
}
