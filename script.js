/* ===========================
   3D BACKGROUND — floating orbs + particles
   =========================== */
(function(){
  const canvas = document.getElementById('bg-canvas');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, window.innerWidth/window.innerHeight, 0.1, 1000);
  camera.position.z = 8;

  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lights
  const ambient = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambient);
  const point1 = new THREE.PointLight(0xff3df0, 2, 50);
  point1.position.set(-5,3,4); scene.add(point1);
  const point2 = new THREE.PointLight(0x00f0c8, 2, 50);
  point2.position.set(5,-2,4); scene.add(point2);
  const point3 = new THREE.PointLight(0x7c5cff, 1.8, 50);
  point3.position.set(0,4,-2); scene.add(point3);

  // Floating orbs (icosahedrons w/ wireframe)
  const orbs = [];
  const orbColors = [0xff3df0, 0x7c5cff, 0x00f0c8, 0xffd23f];

  for(let i=0;i<6;i++){
    const geom = new THREE.IcosahedronGeometry(0.7 + Math.random()*0.6, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: orbColors[i % orbColors.length],
      metalness: 0.6,
      roughness: 0.2,
      wireframe: true,
      transparent:true,
      opacity:0.55
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(
      (Math.random()-0.5)*14,
      (Math.random()-0.5)*8,
      (Math.random()-0.5)*6 - 2
    );
    mesh.userData = {
      speed: 0.002 + Math.random()*0.005,
      rotSpeed: {x:Math.random()*0.01, y:Math.random()*0.01},
      offset: Math.random()*Math.PI*2
    };
    scene.add(mesh);
    orbs.push(mesh);
  }

  // Solid glowing core orbs
  const coreGeom = new THREE.SphereGeometry(0.5, 32, 32);
  const coreMat = new THREE.MeshBasicMaterial({color:0xff3df0, transparent:true, opacity:0.6});
  const core = new THREE.Mesh(coreGeom, coreMat);
  core.position.set(3,1,0);
  scene.add(core);

  const core2Geom = new THREE.SphereGeometry(0.35, 32, 32);
  const core2Mat = new THREE.MeshBasicMaterial({color:0x00f0c8, transparent:true, opacity:0.7});
  const core2 = new THREE.Mesh(core2Geom, core2Mat);
  core2.position.set(-4,-1,1);
  scene.add(core2);

  // Particle field
  const particleCount = 600;
  const particleGeom = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount*3);
  const pColors = new Float32Array(particleCount*3);
  const pal = [
    [1,0.24,0.94],
    [0.49,0.36,1],
    [0,0.94,0.78],
    [1,0.82,0.25]
  ];
  for(let i=0;i<particleCount;i++){
    positions[i*3]   = (Math.random()-0.5)*30;
    positions[i*3+1] = (Math.random()-0.5)*20;
    positions[i*3+2] = (Math.random()-0.5)*20 - 5;
    const c = pal[Math.floor(Math.random()*pal.length)];
    pColors[i*3] = c[0];
    pColors[i*3+1] = c[1];
    pColors[i*3+2] = c[2];
  }
  particleGeom.setAttribute('position', new THREE.BufferAttribute(positions,3));
  particleGeom.setAttribute('color', new THREE.BufferAttribute(pColors,3));
  const particleMat = new THREE.PointsMaterial({
    size:0.045,
    vertexColors:true,
    transparent:true,
    opacity:0.85,
    sizeAttenuation:true
  });
  const particles = new THREE.Points(particleGeom, particleMat);
  scene.add(particles);

  // Mouse parallax
  let mx=0, my=0, tmx=0, tmy=0;
  window.addEventListener('mousemove', e=>{
    tmx = (e.clientX/window.innerWidth - 0.5)*2;
    tmy = (e.clientY/window.innerHeight - 0.5)*2;
  });

  // Scroll parallax
  let scrollY = 0;
  window.addEventListener('scroll', ()=>{
    scrollY = window.scrollY;
  });

  // Resize
  window.addEventListener('resize', ()=>{
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate(){
    const t = clock.getElapsedTime();

    // smooth mouse follow
    mx += (tmx - mx)*0.05;
    my += (tmy - my)*0.05;

    camera.position.x = mx*0.8;
    camera.position.y = -my*0.5 - scrollY*0.0008;
    camera.lookAt(0,0,0);

    // orbs float + rotate
    orbs.forEach(o=>{
      o.rotation.x += o.userData.rotSpeed.x;
      o.rotation.y += o.userData.rotSpeed.y;
      o.position.y += Math.sin(t + o.userData.offset)*0.005;
      o.position.x += Math.cos(t*0.5 + o.userData.offset)*0.003;
    });

    // cores pulse
    const s1 = 1 + Math.sin(t*1.5)*0.15;
    core.scale.set(s1,s1,s1);
    const s2 = 1 + Math.cos(t*2)*0.18;
    core2.scale.set(s2,s2,s2);

    // particles slowly drift
    particles.rotation.y = t*0.02;
    particles.rotation.x = t*0.01;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ===========================
   CUSTOM CURSOR
   =========================== */
(function(){
  if(window.matchMedia('(max-width:900px)').matches) return;
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove', e=>{
    mx=e.clientX; my=e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
  });
  function loop(){
    rx += (mx-rx)*0.18;
    ry += (my-ry)*0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  document.querySelectorAll('a, .btn, .skill-card, .job, .cert, .stat, .tool-pill').forEach(el=>{
    el.addEventListener('mouseenter', ()=>{
      ring.style.width='60px';
      ring.style.height='60px';
      ring.style.background='rgba(255,61,240,.15)';
    });
    el.addEventListener('mouseleave', ()=>{
      ring.style.width='36px';
      ring.style.height='36px';
      ring.style.background='transparent';
    });
  });
})();

/* ===========================
   SCROLL REVEAL
   =========================== */
(function(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, {threshold:0.12, rootMargin:'0px 0px -60px 0px'});
  els.forEach(el=>io.observe(el));
})();

/* ===========================
   NAV smooth scroll
   =========================== */
document.querySelectorAll('nav a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href');
    if(id.length>1){
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({behavior:'smooth'});
    }
  });
});
