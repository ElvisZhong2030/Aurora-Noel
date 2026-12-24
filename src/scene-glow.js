import {HalfFloatType, ShaderMaterial, Vector2, WebGLRenderTarget} from 'three';
import {FullScreenQuad, Pass} from 'three/addons/postprocessing/Pass.js';

const vertexShader = `
  varying vec2 vUv;
  void main(){
    vUv=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`;

const extractHighlights = `
  uniform sampler2D image;
  uniform vec2 offset;
  varying vec2 vUv;
  vec3 highlight(vec2 uv){
    vec3 color=texture2D(image,uv).rgb;
    float luminance=dot(color,vec3(.2126,.7152,.0722));
    return color*smoothstep(.54,.79,luminance);
  }
  void main(){
    vec3 color=highlight(vUv+offset)+highlight(vUv-offset)
      +highlight(vUv+vec2(offset.x,-offset.y))+highlight(vUv+vec2(-offset.x,offset.y));
    gl_FragColor=vec4(color*.25,1.);
  }
`;

const blurHighlights = `
  uniform sampler2D image;
  uniform vec2 stepUV;
  varying vec2 vUv;
  void main(){
    vec3 color=texture2D(image,vUv).rgb*.227027;
    vec2 nearOffset=stepUV*1.384615;
    vec2 farOffset=stepUV*3.230769;
    color+=(texture2D(image,vUv+nearOffset).rgb+texture2D(image,vUv-nearOffset).rgb)*.316216;
    color+=(texture2D(image,vUv+farOffset).rgb+texture2D(image,vUv-farOffset).rgb)*.070270;
    gl_FragColor=vec4(color,1.);
  }
`;

const compositeGlow = `
  uniform sampler2D image;
  uniform sampler2D glow;
  varying vec2 vUv;
  void main(){
    vec4 color=texture2D(image,vUv);
    vec3 light=texture2D(glow,vUv).rgb*.34;
    float vignette=1.-.32*smoothstep(.2,.76,length(vUv-.5));
    gl_FragColor=vec4((color.rgb+light)*vignette,1.);
  }
`;

function material(fragmentShader, uniforms) {
  return new ShaderMaterial({uniforms,vertexShader,fragmentShader,depthTest:false,depthWrite:false});
}

export class SceneGlow extends Pass {
  constructor(lite) {
    super();
    this.scale=lite ? .31 : .43;
    this.highlights=new WebGLRenderTarget(1,1,{type:HalfFloatType,depthBuffer:false});
    this.scratch=this.highlights.clone();
    this.extract=material(extractHighlights,{image:{value:null},offset:{value:new Vector2()}});
    this.blur=material(blurHighlights,{image:{value:null},stepUV:{value:new Vector2()}});
    this.composite=material(compositeGlow,{image:{value:null},glow:{value:this.highlights.texture}});
    this.quad=new FullScreenQuad();
  }

  setSize(width,height) {
    const w=Math.max(1,Math.round(width*this.scale));
    const h=Math.max(1,Math.round(height*this.scale));
    this.highlights.setSize(w,h);
    this.scratch.setSize(w,h);
    this.extract.uniforms.offset.value.set(.25/w,.25/h);
  }

  render(renderer,writeBuffer,readBuffer) {
    this.extract.uniforms.image.value=readBuffer.texture;
    this.quad.material=this.extract;
    renderer.setRenderTarget(this.highlights);
    this.quad.render(renderer);

    this.quad.material=this.blur;
    this.blur.uniforms.image.value=this.highlights.texture;
    this.blur.uniforms.stepUV.value.set(1.35/this.highlights.width,0);
    renderer.setRenderTarget(this.scratch);
    this.quad.render(renderer);

    this.blur.uniforms.image.value=this.scratch.texture;
    this.blur.uniforms.stepUV.value.set(0,1.35/this.highlights.height);
    renderer.setRenderTarget(this.highlights);
    this.quad.render(renderer);

    this.composite.uniforms.image.value=readBuffer.texture;
    this.quad.material=this.composite;
    renderer.setRenderTarget(this.renderToScreen?null:writeBuffer);
    this.quad.render(renderer);
  }

  dispose() {
    this.highlights.dispose();
    this.scratch.dispose();
    this.extract.dispose();
    this.blur.dispose();
    this.composite.dispose();
    this.quad.dispose();
  }
}
