import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';


const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);


const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(
  60,                                      
  window.innerWidth / window.innerHeight,  
  0.1,                                     
  1000                                     
);
camera.position.set(0, 2, 5);


const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
directionalLight.position.set(5, 10, 7);
directionalLight.castShadow = true;
scene.add(directionalLight);


const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;   
controls.dampingFactor = 0.05;


const loader = new GLTFLoader();

loader.load(
  'models/wolf__realistic_animated_3d_model.glb',        
  (gltf) => {
    const model = gltf.scene;
    scene.add(model);
    console.log('Modelo carregado com sucesso!');
  },
  (xhr) => {
    const percentual = (xhr.loaded / xhr.total) * 100;
    console.log(`Carregando: ${percentual.toFixed(1)}%`);
  },
  (error) => {
    console.error('Erro ao carregar o modelo:', error);
  }
);


window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});


function animate() {
  requestAnimationFrame(animate);
  controls.update();        
  renderer.render(scene, camera);
}

animate();