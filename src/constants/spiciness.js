// 辣度等级常量
export const SPICINESS_LEVELS = {
  NOT_SPICY: {
    value: 0,
    text: '不辣',
    style: 'spiciness-not'
  },
  MILD: {
    value: 1,
    text: '微辣',
    style: 'spiciness-mild'
  },
  MEDIUM: {
    value: 2,
    text: '中辣',
    style: 'spiciness-medium'
  },
  HOT: {
    value: 3,
    text: '特辣',
    style: 'spiciness-hot'
  }
};

// 默认辣度等级
export const DEFAULT_SPICINESS = SPICINESS_LEVELS.NOT_SPICY;

// 辣度等级数组
export const SPICINESS_LEVELS_ARRAY = Object.values(SPICINESS_LEVELS);