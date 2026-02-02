import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { OBJLoader } from 'three/examples/jsm/Addons.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import appIcon from './assets/painted.png';
import BACK from './assets/BACK.png';
import MUSIC1 from './assets/collide1.mp3';
import MUSIC2 from './assets/collide2.mp3';
let collide1 = new Audio(MUSIC1);
let collide2 = new Audio(MUSIC2);
collide2.volume = 0.15;
const OBJAP = new URL('./assets/footballgoal.obj', import.meta.url).href;
window.addEventListener("select", event => {
  event.preventDefault();
})
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(30, 28, 0);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
let oneGol = 0
let tooGol = 0
let title: HTMLElement | null = document.querySelector("label");
if (title) {
    title.innerHTML = `red: ${oneGol} || blue: ${tooGol}`
}
const World = new CANNON.World({
  gravity: new CANNON.Vec3(0, -20.81, 0)
})
const slipperyMaterial = new CANNON.Material('slipperyMaterial');
const groundMaterial = new CANNON.Material('groundMaterial');
const contactMaterial = new CANNON.ContactMaterial(
  groundMaterial,
  slipperyMaterial,
  {
    friction: 0.001,
    restitution: 0
  }
);
const textureLoader = new THREE.TextureLoader();
World.addContactMaterial(contactMaterial);
const Geopla = new THREE.PlaneGeometry(20, 75)
let iMGBACK = textureLoader.load(BACK)
const Matpla = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  map: iMGBACK,
  roughness: 0.3,
  metalness: 1.0,
  clearcoat: 0.5,
  clearcoatRoughness: 0.1,
  ior: 1.0,
  transmission: 0.0,
  specularIntensity: 0.9,
  envMapIntensity: 1.5,
  flatShading: false,
  vertexColors: false
})
const Meshpla = new THREE.Mesh(Geopla, Matpla)
scene.add(Meshpla)
Meshpla.rotation.x = -Math.PI / 2
const planBody = new CANNON.Body({
  shape: new CANNON.Box(new CANNON.Vec3(10, 75, 0.1)),
  mass: 0,
  material: groundMaterial
})
planBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0)
World.addBody(planBody)
const cubeTexture = textureLoader.load(appIcon);
cubeTexture.wrapS = THREE.RepeatWrapping;
cubeTexture.wrapT = THREE.RepeatWrapping;
cubeTexture.repeat.set(5, 1);
cubeTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
const materials = [
  new THREE.MeshBasicMaterial({ color: 0xffffff }),
  new THREE.MeshBasicMaterial({ color: 0xffffff }),
  new THREE.MeshBasicMaterial({ color: 0x00ff00 }),
  new THREE.MeshBasicMaterial({ color: 0xffffff }),
  new THREE.MeshBasicMaterial({ map: cubeTexture }),
  new THREE.MeshBasicMaterial({ map: cubeTexture }),
];
const divarGeometry = new THREE.BoxGeometry(75, 3, 1);
const divarGeometry2 = new THREE.BoxGeometry(5.5, 3, 1);
const divarMesh = new THREE.Mesh(divarGeometry, materials);
scene.add(divarMesh);
const divarMesh2 = new THREE.Mesh(divarGeometry, materials);
scene.add(divarMesh2);
const divarMesh3 = new THREE.Mesh(divarGeometry2, materials);
scene.add(divarMesh3);
const divarMesh3_2 = new THREE.Mesh(divarGeometry2, materials);
scene.add(divarMesh3_2);
const divarMesh4 = new THREE.Mesh(divarGeometry2, materials);
scene.add(divarMesh4);
const divarMesh4_2 = new THREE.Mesh(divarGeometry2, materials);
scene.add(divarMesh4_2);
const divarShape = new CANNON.Box(new CANNON.Vec3(75 / 2, 32, 1 / 2));
const divarShape2 = new CANNON.Box(new CANNON.Vec3(5.5 / 2, 32, 1 / 2));
const divarBody = new CANNON.Body({
  mass: 0,
  shape: divarShape,
  material: groundMaterial
});
divarBody.quaternion.setFromEuler(0, -Math.PI / 2, 0)
divarBody.position.set(11, 1.3, 0)
World.addBody(divarBody);
divarMesh.position.copy(divarBody.position);
divarMesh.quaternion.copy(divarBody.quaternion);
const divarBody2 = new CANNON.Body({
  mass: 0,
  shape: divarShape,
  material: groundMaterial
});
divarBody2.quaternion.setFromEuler(0, -Math.PI / 2, 0)
divarBody2.position.set(-11, 1.3, 0)
World.addBody(divarBody2);
divarMesh2.position.copy(divarBody2.position);
divarMesh2.quaternion.copy(divarBody2.quaternion);
const divarBody3 = new CANNON.Body({
  mass: 0,
  shape: divarShape2,
});
divarBody3.quaternion.setFromEuler(0, 0, 0)
divarBody3.position.set(8, 1.3, 37)
World.addBody(divarBody3);
divarMesh3.position.copy(divarBody3.position);
divarMesh3.quaternion.copy(divarBody3.quaternion);
const divarBody3_2 = new CANNON.Body({
  mass: 0,
  shape: divarShape2,
});
divarBody3_2.quaternion.setFromEuler(0, 0, 0)
divarBody3_2.position.set(-8, 1.3, 37)
World.addBody(divarBody3_2);
divarMesh3_2.position.copy(divarBody3_2.position);
divarMesh3_2.quaternion.copy(divarBody3_2.quaternion);
const divarBody4 = new CANNON.Body({
  mass: 0,
  shape: divarShape2,
});
divarBody4.quaternion.setFromEuler(0, 0, 0)
divarBody4.position.set(-8, 1.3, -37)
World.addBody(divarBody4);
divarMesh4.position.copy(divarBody4.position);
divarMesh4.quaternion.copy(divarBody4.quaternion);
const divarBody4_2 = new CANNON.Body({
  mass: 0,
  shape: divarShape2,
});
divarBody4_2.quaternion.setFromEuler(0, 0, 0)
divarBody4_2.position.set(8, 1.3, -37)
World.addBody(divarBody4_2);
divarMesh4_2.position.copy(divarBody4_2.position);
divarMesh4_2.quaternion.copy(divarBody4_2.quaternion);
const MODEL = new OBJLoader();
MODEL.load(OBJAP, (obj) => {
  console.log(obj);
  obj.scale.set(0.02, 0.04, 0.04);
  obj.position.set(-5, 3, -37);
  obj.rotation.x = -(Math.PI / 2);
  const myMaterial = new THREE.MeshBasicMaterial({
    color: 0xede6d6,
    roughness: 0.5,
    metalness: 0.3,
  });
  obj.traverse(function (child) {
    if (child.isMesh) {
      child.material = myMaterial;
      child.castShadow = true;
      child.receiveShadow = true;
      child.material.needsUpdate = true;
    }
  });
  scene.add(obj);
});
const GeoGat = new THREE.BoxGeometry(10, 6.7, 2)
const MatGat = new THREE.MeshBasicMaterial({ color: 0x00ff00, opacity: 0, transparent: true })
const MeshGat = new THREE.Mesh(GeoGat, MatGat)
MeshGat.position.set(0, 3.30, -41)
scene.add(MeshGat)
const GatBody = new CANNON.Body({
  shape: new CANNON.Box(new CANNON.Vec3(5, 3.35, 1)),
  mass: 0,
  position: new CANNON.Vec3(0, 3.25, -41),
  collisionResponse: false
})
console.log(MeshGat, GatBody);

World.addBody(GatBody)
MODEL.load(OBJAP, (obj) => {
  console.log(obj);
  obj.scale.set(0.02, 0.04, 0.04);
  obj.position.set(5, 3, 37);
  obj.rotation.x = -(Math.PI / 2);
  obj.rotation.z = -(Math.PI * 1);
  const myMaterial = new THREE.MeshBasicMaterial({
    color: 0xede6d6,
    roughness: 0.5,
    metalness: 0.3,
  });
  obj.traverse(function (child) {
    if (child.isMesh) {
      child.material = myMaterial;
      child.castShadow = true;
      child.receiveShadow = true;
      child.material.needsUpdate = true;
    }
  });
  scene.add(obj);
});
const GeoGat2 = new THREE.BoxGeometry(10, 6.7, 2)
const MatGat2 = new THREE.MeshBasicMaterial({ color: 0x00ff00, opacity: 0, transparent: true })
const MeshGat2 = new THREE.Mesh(GeoGat2, MatGat2)
MeshGat2.position.set(0, 3.30, 41)
scene.add(MeshGat2)
const GatBody2 = new CANNON.Body({
  shape: new CANNON.Box(new CANNON.Vec3(10, 3.35, 1)),
  mass: 0,
  position: new CANNON.Vec3(0, 3.30, 41),
  collisionResponse: false
})
World.addBody(GatBody2)
const GeoSph2 = new THREE.SphereGeometry(2)
const MatSph2 = new THREE.MeshBasicMaterial({ color: "yellow", wireframe: true })
const MeshSph2 = new THREE.Mesh(GeoSph2, MatSph2)
scene.add(MeshSph2)
const sphBody2 = new CANNON.Body({
  shape: new CANNON.Sphere(2),
  mass: 100,
  position: new CANNON.Vec3(0, 2, 0)
})

World.addBody(sphBody2)
console.log(MeshSph2, sphBody2);
const radiusTop = 3;
const radiusBottom = 3;
const height = 2;
const numSegments = 20;
const playerBody = new CANNON.Body({
  mass: 500,
  shape: new CANNON.Cylinder(radiusTop, radiusBottom, height, numSegments),
  position: new CANNON.Vec3(0, 2, 20),
  material: slipperyMaterial
});
World.addBody(playerBody);
playerBody.fixedRotation = true;
playerBody.updateMassProperties();
const playerBody2 = new CANNON.Body({
  mass: 500,
  shape: new CANNON.Cylinder(radiusTop, radiusBottom, height, numSegments),
  position: new CANNON.Vec3(0, 2, -20),
  material: slipperyMaterial
});
World.addBody(playerBody2);
playerBody2.fixedRotation = true;
playerBody2.updateMassProperties();
playerBody2.id = 102;
playerBody.id = 101;
const keys = {};
const keys2 = {};
window.addEventListener('keydown', (e) => keys[e.code] = true);
window.addEventListener('keyup', (e) => keys[e.code] = false);
window.addEventListener('keydown', (e) => keys2[e.code] = true);
window.addEventListener('keyup', (e) => keys2[e.code] = false);
function handleControls() {
  const force = 18;
  const velocity = playerBody.velocity;
  const velocity2 = playerBody2.velocity;
  if (keys['KeyW']) {
    velocity.x = -force;
  }
  if (keys['KeyS']) {
    velocity.x = force;
  }
  if (keys['KeyA']) {
    velocity.z = force;
  }
  if (keys['KeyD']) {
    velocity.z = -force;
  }
  if (keys['ArrowUp']) {
    velocity2.x = -force;
  }
  if (keys['ArrowDown']) {
    velocity2.x = force;
  }
  if (keys['ArrowLeft']) {
    velocity2.z = force;
  }
  if (keys['ArrowRight']) {
    velocity2.z = -force;
  }
}
const geometry = new THREE.CylinderGeometry(radiusTop, radiusBottom, height, numSegments);
const material = new THREE.MeshPhysicalMaterial({
  color: 0xff0000,
  metalness: 0.3,
  roughness: 0.6,
});
const material2 = new THREE.MeshPhysicalMaterial({
  color: 0x0000ff,
  metalness: 0.3,
  roughness: 0.6,
});
const playerMesh = new THREE.Mesh(geometry, material);
scene.add(playerMesh);
const playerMesh2 = new THREE.Mesh(geometry, material2);
scene.add(playerMesh2);
GatBody.addEventListener("collide", (event) => TestGoal(event, "ONE"))
GatBody2.addEventListener("collide", (event) => TestGoal(event, "TOO"))
function TestGoal(event, rol: string) {
  console.log("id:", event.body.id);

  if (event.body.id === 9) {
    setTimeout(() => {
      playerBody.position.set(0, 2, 20)
      playerBody2.position.set(0, 2, -20)
      sphBody2.position.set(0, 2, 0)
      if (title) {
          if (rol === "ONE") {
            ++oneGol
            title.innerHTML = `red: ${oneGol} || blue: ${tooGol}`
          } else {
            ++tooGol
            title.innerHTML = `red: ${oneGol} || blue: ${tooGol}`
          }
      }
    }, 1000)
  }
}
playerBody.addEventListener("collide", event => {
  event.body.id == 102 ? collide1?.play() : event.body.id == 9 ? collide2?.play() : '';
})
playerBody2.addEventListener("collide", event => {
  event.body.id == 9 ? collide2?.play() : '';
})
const ambientLight = new THREE.AmbientLight(0xffffff, 50);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 30);
directionalLight.position.set(0, 13, 0);
scene.add(directionalLight);
directionalLight.castShadow = true;
const pointLight = new THREE.PointLight(0xffffff, 0.8);
pointLight.position.set(-3, 5, 3);
scene.add(pointLight);
const rectLight = new THREE.RectAreaLight(0xffffff, 4, 4, 4);
rectLight.position.set(5, 5, 5);
rectLight.lookAt(0, 0, 0);
scene.add(rectLight);
let FLAG:boolean = true;
new OrbitControls(camera, renderer.domElement);
function animate() {
  if (FLAG) {
    handleControls();
    World.step(1 / 60);
    Meshpla.position.copy(planBody.position)
    Meshpla.quaternion.copy(planBody.quaternion)
    playerMesh.position.copy(playerBody.position)
    playerMesh.quaternion.copy(playerBody.quaternion)
    playerMesh2.position.copy(playerBody2.position)
    playerMesh2.quaternion.copy(playerBody2.quaternion)
    MeshSph2.position.copy(sphBody2.position)
    MeshSph2.quaternion.copy(sphBody2.quaternion)
    playerBody.position.y = 1;
    playerBody2.position.y = 1;
    MeshGat.position.copy(GatBody.position)
    MeshGat.quaternion.copy(GatBody.quaternion)
    MeshGat2.position.copy(GatBody2.position)
    MeshGat2.quaternion.copy(GatBody2.quaternion)
    renderer.render(scene, camera);
  }
}
renderer.setAnimationLoop(animate);
window.addEventListener("keydown", (event) => {
  if (event.code == 'Escape') {
    if (FLAG){
      FLAG = false;
      document.body.style.setProperty("filter", "blur(10px)");
    } else {
      FLAG = true;
      document.body.style.removeProperty("filter");
    }
  }
})




const g = new THREE.BoxGeometry(10, 3, 4);
const m = new THREE.Mesh(g, MatGat);
scene.add(m);
const s = new CANNON.Box(new CANNON.Vec3(10 / 2, 33, 4 / 2));
const b = new CANNON.Body({
  mass: 0,
  shape: s,
  material: groundMaterial
});
b.quaternion.setFromEuler(0, -Math.PI , 0)
b.position.set(1, 1.3, -44.6)
m.position.copy(b.position);
m.quaternion.copy(b.quaternion);
World.addBody(b);

const b2 = new CANNON.Body({
  mass: 0,
  shape: s,
  material: groundMaterial
});
b2.quaternion.setFromEuler(0, -Math.PI , 0)
b2.position.set(1, 1.3, 44.6)
m.position.copy(b2.position);
m.quaternion.copy(b2.quaternion);
World.addBody(b2);
