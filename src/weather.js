export const defaultWeather = 'aurora';

export const weatherPresets = {
  aurora: {
    label: '极光夜',
    sky: {auroraStrength: 1, starlight: 1, cloudCover: 0, mist: 0},
    snow: 1,
  },
  clear: {
    label: '晴夜',
    sky: {auroraStrength: 0, starlight: 1, cloudCover: 0, mist: 0},
    snow: 0,
  },
  snow: {
    label: '降雪',
    sky: {auroraStrength: .12, starlight: .12, cloudCover: 1, mist: .37},
    snow: 1.7,
  },
  mist: {
    label: '薄雾',
    sky: {auroraStrength: .28, starlight: .44, cloudCover: .3, mist: 1},
    snow: .12,
  },
};

export const weatherByNumber = [null, 'aurora', 'clear', 'snow', 'mist'];
