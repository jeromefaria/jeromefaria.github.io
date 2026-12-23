export const VERTEX_SHADER = `#version 300 es
void main(){
  vec2 position = vec2((gl_VertexID==1)?3.:-1., (gl_VertexID==2)?3.:-1.);
  gl_Position = vec4(position, 0., 1.);
}`;

export const FIELD_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uToneStatic;
uniform sampler2D uToneFrame;
uniform vec4 uWarpBands[6];
uniform float uPaletteStops[9];
uniform vec3 uPaletteColors[9];
uniform float uGenWidth, uGenHeight, uFieldSigma, uContrastGain, uPaletteLow, uPaletteHigh, uWarpStrength;
out vec4 outColor;
vec3 paletteColor(float position){
  float clamped = clamp(position, 0., 1.);
  for(int stop=0; stop<8; stop++){
    if(clamped <= uPaletteStops[stop+1]){
      float span = (clamped-uPaletteStops[stop])/(uPaletteStops[stop+1]-uPaletteStops[stop]);
      span = span*span*(3.-2.*span);
      return mix(uPaletteColors[stop], uPaletteColors[stop+1], span);
    }
  }
  return uPaletteColors[8];
}
void main(){
  float normalizedX = gl_FragCoord.x / uGenWidth;
  float normalizedY = (uGenHeight - gl_FragCoord.y) / uGenWidth;
  float warpX = 0., warpY = 0.;
  for(int band=0; band<3; band++){
    vec4 warp = uWarpBands[band];
    warpX += sin(warp.x*(normalizedX*warp.y + normalizedY*warp.z) + warp.w);
  }
  for(int band=3; band<6; band++){
    vec4 warp = uWarpBands[band];
    warpY += sin(warp.x*(normalizedX*warp.y + normalizedY*warp.z) + warp.w);
  }
  float warpedX = normalizedX + warpX*uWarpStrength/3.;
  float warpedY = normalizedY + warpY*uWarpStrength/3.;
  float fieldValue = 0.;
  for(int tone=0; tone<38; tone++){
    vec4 toneStatic = texelFetch(uToneStatic, ivec2(tone,0), 0);
    vec4 toneFrame = texelFetch(uToneFrame, ivec2(tone,0), 0);
    if(toneFrame.x > 0.01){
      fieldValue += toneFrame.x * sin(toneStatic.x*(warpedX*toneStatic.y + warpedY*toneStatic.z) + toneFrame.y);
    }
  }
  float level = 0.5 + 0.5*tanh(uContrastGain*fieldValue/uFieldSigma);
  level = uPaletteLow + level*(uPaletteHigh-uPaletteLow);
  outColor = vec4(paletteColor(level)/255., 1.);
}`;

export const UPSCALE_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uOutputSize;
uniform float uSourceAspect;
uniform float uDitherEnabled;
out vec4 outColor;
float hash21(vec2 point){ point = fract(point*vec2(123.34,456.21)); point += dot(point, point+45.32); return fract(point.x*point.y); }
void main(){
  float outputAspect = uOutputSize.x / uOutputSize.y;
  vec2 coverScale = outputAspect > uSourceAspect
    ? vec2(1., uSourceAspect / outputAspect)
    : vec2(outputAspect / uSourceAspect, 1.);
  vec2 texCoord = (gl_FragCoord.xy / uOutputSize - .5) * coverScale + .5;
  vec3 color = texture(uSource, texCoord).rgb * 255.;
  if(uDitherEnabled > 0.5){
    color += hash21(gl_FragCoord.xy) + hash21(gl_FragCoord.xy+7.7) - 1.;
  }
  outColor = vec4(clamp(color, 0., 255.)/255., 1.);
}`;

export const blurFragment = (radius: number, sigma: number, horizontal: boolean): string => {
  const sample = horizontal
    ? 'ivec2 sampleCoord = ivec2(reflect101(texel.x+tap, uAxisSize), texel.y);'
    : 'ivec2 sampleCoord = ivec2(texel.x, reflect101(texel.y+tap, uAxisSize));';
  return `#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform int uAxisSize;
out vec4 outColor;
int reflect101(int index, int size){
  if(size==1) return 0;
  int period = 2*(size-1);
  int wrapped = index % period; if(wrapped<0) wrapped += period;
  return wrapped<size ? wrapped : period-wrapped;
}
void main(){
  ivec2 texel = ivec2(gl_FragCoord.xy);
  vec3 colorSum = vec3(0.);
  float weightSum = 0.;
  for(int tap=-${radius}; tap<=${radius}; tap++){
    float weight = exp(-float(tap*tap)/(2.*${sigma.toFixed(6)}*${sigma.toFixed(6)}));
    ${sample}
    colorSum += weight * texelFetch(uSource, sampleCoord, 0).rgb;
    weightSum += weight;
  }
  outColor = vec4(colorSum/weightSum, 1.);
}`;
};
