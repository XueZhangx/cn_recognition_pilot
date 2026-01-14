// config.js 
const EXPERIMENT_CONFIG = {

  restDuration: 10, 
  videoDuration: 180, // test -- 3 exp -- 180
  
  // 存储键名
  storageKey: 'visual_memory_exp_v1',
  

  videos: [
    {
      id: "Ratchef",
      intactPath: "videos/intact/Ratchef.mp4",
      disruptedPath: "videos/disrupted/Ratchef_disrupted.mp4",
      
      // temporal问题按类别分组
      temporalCategories: [
        {
          name: "Boundary-Boundary",
          questions: [
            { 
              id: "bb1", 
              frameA: "stimuli/temporal/Ratchef/Boundary-Boundary/Ratchef_B2_2.png", 
              frameB: "stimuli/temporal/Ratchef/Boundary-Boundary/Ratchef_B4_1.png", 
              correct: "A" 
            },
            { 
              id: "bb2", 
              frameA: "stimuli/temporal/Ratchef/Boundary-Boundary/Ratchef_B4_2.png", 
              frameB: "stimuli/temporal/Ratchef/Boundary-Boundary/Ratchef_B6_1.png", 
              correct: "B" 
            }
          ]
        },
        {
          name: "Boundary-Within",
          questions: [
            { 
              id: "bw1", 
              frameA: "stimuli/temporal/Ratchef/Boundary-Within/Ratchef_B2_1.png", 
              frameB: "stimuli/temporal/Ratchef/Boundary-Within/Ratchef_W5_1.png", 
              correct: "A" 
            },
            { 
              id: "bw2", 
              frameA: "stimuli/temporal/Ratchef/Boundary-Within/Ratchef_B6_2.png", 
              frameB: "stimuli/temporal/Ratchef/Boundary-Within/Ratchef_W5_2.png", 
              correct: "B" 
            }
          ]
        },
        {
          name: "Within-Within",
          questions: [
            { 
              id: "ww1", 
              frameA: "stimuli/temporal/Ratchef/Within-Within/Ratchef_W3_1.png", 
              frameB: "stimuli/temporal/Ratchef/Within-Within/Ratchef_W3_2.png", 
              correct: "A" 
            },
            { 
              id: "ww2", 
              frameA: "stimuli/temporal/Ratchef/Within-Within/Ratchef_W7_2.png", 
              frameB: "stimuli/temporal/Ratchef/Within-Within/Ratchef_W7_1.png", 
              correct: "B" 
            }
          ]
        }
      ],
      
      // 3-AFC问题
      afcQuestions: [
        { 
          id: "a1", 
          question: "谁做了早餐？", 
          options: [
            { id: "A", image: "stimuli/afc/Ratchef/q1/rat.png" },
            { id: "B", image: "stimuli/afc/Ratchef/q1/boy.png" },
            { id: "C", image: "stimuli/afc/Ratchef/q1/girl.png" }
          ], 
          correct: "A" 
        },
        { 
          id: "a2", 
          question: "小老鼠在哪里睡的觉？", 
          options: [
            { id: "A", image: "stimuli/afc/Ratchef/q2/sofa.png" },
            { id: "B", image: "stimuli/afc/Ratchef/q2/glove.png" },
            { id: "C", image: "stimuli/afc/Ratchef/q2/table.png" }
          ], 
          correct: "B" 
        },
        { 
          id: "a3", 
          question: "男孩醒来时，小老鼠在哪里？", 
          options: [
            { id: "A", image: "stimuli/afc/Ratchef/q3/window.png" },
            { id: "B", image: "stimuli/afc/Ratchef/q3/window2.png" },
            { id: "C", image: "stimuli/afc/Ratchef/q3/table.png" }
          ], 
          correct: "C" 
        }
      ]
    },
    {
      id: "Tangled",
      intactPath: "videos/intact/Tangled.mp4",
      disruptedPath: "videos/disrupted/Tangled_disrupted.mp4",
      
      // temporal问题按类别分组
      temporalCategories: [
        {
          name: "Boundary-Boundary",
          questions: [
            { 
              id: "bb1", 
              frameA: "stimuli/temporal/Tangled/Boundary-Boundary/Tangled_B2_1.png", 
              frameB: "stimuli/temporal/Tangled/Boundary-Boundary/Tangled_B5_1.png", 
              correct: "A" 
            },
            { 
              id: "bb2", 
              frameA: "stimuli/temporal/Tangled/Boundary-Boundary/Tangled_B6_1.png", 
              frameB: "stimuli/temporal/Tangled/Boundary-Boundary/Tangled_B2_2.png", 
              correct: "B" 
            }
          ]
        },
        {
          name: "Boundary-Within",
          questions: [
            { 
              id: "bw1", 
              frameA: "stimuli/temporal/Tangled/Boundary-Within/Tangled_W4_1.png", 
              frameB: "stimuli/temporal/Tangled/Boundary-Within/Tangled_B5_2.png", 
              correct: "A" 
            },
            { 
              id: "bw2", 
              frameA: "stimuli/temporal/Tangled/Boundary-Within/Tangled_B6_2.png", 
              frameB: "stimuli/temporal/Tangled/Boundary-Within/Tangled_W4_2.png", 
              correct: "B" 
            }
          ]
        },
        {
          name: "Within-Within",
          questions: [
            { 
              id: "ww1", 
              frameA: "stimuli/temporal/Tangled/Within-Within/Tangled_W3_1.png", 
              frameB: "stimuli/temporal/Tangled/Within-Within/Tangled_W3_2.png", 
              correct: "A" 
            },
            { 
              id: "ww2", 
              frameA: "stimuli/temporal/Tangled/Within-Within/Tangled_W7_2.png", 
              frameB: "stimuli/temporal/Tangled/Within-Within/Tangled_W7_1.png", 
              correct: "B" 
            }
          ]
        }
      ],
      
      // 3-AFC问题
      afcQuestions: [
        { 
          id: "a1", 
          question: "最后谁抢到了背包？", 
          options: [
            { id: "A", image: "stimuli/afc/Tangled/q1/thief2.png" },
            { id: "B", image: "stimuli/afc/Tangled/q1/thief1.png" },
            { id: "C", image: "stimuli/afc/Tangled/q1/horse.png" }
          ], 
          correct: "B" 
        },
        { 
          id: "a2", 
          question: "抢夺背包的最终地点发生在哪里？", 
          options: [
            { id: "A", image: "stimuli/afc/Tangled/q2/tree.png" },
            { id: "B", image: "stimuli/afc/Tangled/q2/grass.png" },
            { id: "C", image: "stimuli/afc/Tangled/q2/clif.png" }
          ], 
          correct: "C" 
        },
        { 
          id: "a3", 
          question: "白马的主人是谁？", 
          options: [
            { id: "A", image: "stimuli/afc/Tangled/q3/general.png" },
            { id: "B", image: "stimuli/afc/Tangled/q3/thief1.png" },
            { id: "C", image: "stimuli/afc/Tangled/q3/thief2.png" }
          ], 
          correct: "A" 
        }
      ]
    },
    {
      id: "Robinhood",
      intactPath: "videos/intact/Robinhood.mp4",
      disruptedPath: "videos/disrupted/Robinhood_disrupted.mp4",
      
      // temporal问题按类别分组
      temporalCategories: [
        {
          name: "Boundary-Boundary",
          questions: [
            { 
              id: "bb1", 
              frameA: "stimuli/temporal/Robinhood/Boundary-Boundary/Robinhood_B2_2.png", 
              frameB: "stimuli/temporal/Robinhood/Boundary-Boundary/Robinhood_B4_1.png", 
              correct: "A" 
            },
            { 
              id: "bb2", 
              frameA: "stimuli/temporal/Robinhood/Boundary-Boundary/Robinhood_B7_2.png", 
              frameB: "stimuli/temporal/Robinhood/Boundary-Boundary/Robinhood_B4_2.png", 
              correct: "B" 
            }
          ]
        },
        {
          name: "Boundary-Within",
          questions: [
            { 
              id: "bw1", 
              frameA: "stimuli/temporal/Robinhood/Boundary-Within/Robinhood_B2.png", 
              frameB: "stimuli/temporal/Robinhood/Boundary-Within/Robinhood_W8_2.png", 
              correct: "A" 
            },
            { 
              id: "bw2", 
              frameA: "stimuli/temporal/Robinhood/Boundary-Within/Robinhood_W8_1.png", 
              frameB: "stimuli/temporal/Robinhood/Boundary-Within/Robinhood_B7_1.png", 
              correct: "B" 
            }
          ]
        },
        {
          name: "Within-Within",
          questions: [
            { 
              id: "ww1", 
              frameA: "stimuli/temporal/Robinhood/Within-Within/Robinhood_W5_1.png", 
              frameB: "stimuli/temporal/Robinhood/Within-Within/Robinhood_W5_2.png", 
              correct: "A" 
            },
            { 
              id: "ww2", 
              frameA: "stimuli/temporal/Robinhood/Within-Within/Robinhood_W6_2.png", 
              frameB: "stimuli/temporal/Robinhood/Within-Within/Robinhood_W6_1.png", 
              correct: "B" 
            }
          ]
        }
      ],
      
      // 3-AFC问题
      afcQuestions: [
        { 
          id: "a1", 
          question: "哪个角色叫\"罗宾汉\"？", 
          options: [
            { id: "A", image: "stimuli/afc/Robinhood/q1/bunnyboy.png" },
            { id: "B", image: "stimuli/afc/Robinhood/q1/turtle.png" },
            { id: "C", image: "stimuli/afc/Robinhood/q1/fox.png" }
          ], 
          correct: "C" 
        },
        { 
          id: "a2", 
          question: "哪个角色收到了生日礼物？", 
          options: [
            { id: "A", image: "stimuli/afc/Robinhood/q2/bunnyboy.png" },
            { id: "B", image: "stimuli/afc/Robinhood/q2/bunnygirl.png" },
            { id: "C", image: "stimuli/afc/Robinhood/q2/bunnygrama.png" }
          ], 
          correct: "A" 
        },
        { 
          id: "a3", 
          question: "大家担心谁会泄露秘密？", 
          options: [
            { id: "A", image: "stimuli/afc/Robinhood/q3/bunnygirl.png" },
            { id: "B", image: "stimuli/afc/Robinhood/q3/turtle.png" },
            { id: "C", image: "stimuli/afc/Robinhood/q3/bunnybaby.png" }
          ], 
          correct: "B" 
        }
      ]
    },
    {
      id: "Planes",
      intactPath: "videos/intact/Planes.mp4",
      disruptedPath: "videos/disrupted/Planes_disrupted.mp4",
      
      // temporal问题按类别分组
      temporalCategories: [
        {
          name: "Boundary-Boundary",
          questions: [
            { 
              id: "bb1", 
              frameA: "stimuli/temporal/Planes/Boundary-Boundary/Planes_B1_1.png", 
              frameB: "stimuli/temporal/Planes/Boundary-Boundary/Planes_B4_1.png", 
              correct: "A" 
            },
            { 
              id: "bb2", 
              frameA: "stimuli/temporal/Planes/Boundary-Boundary/Planes_B6_1.png", 
              frameB: "stimuli/temporal/Planes/Boundary-Boundary/Planes_B1_2.png", 
              correct: "B" 
            }
          ]
        },
        {
          name: "Boundary-Within",
          questions: [
            { 
              id: "bw1", 
              frameA: "stimuli/temporal/Planes/Boundary-Within/Planes_W1_1.png", 
              frameB: "stimuli/temporal/Planes/Boundary-Within/Planes_B4_2.png", 
              correct: "A" 
            },
            { 
              id: "bw2", 
              frameA: "stimuli/temporal/Planes/Boundary-Within/Planes_B6_2.png", 
              frameB: "stimuli/temporal/Planes/Boundary-Within/Planes_W1_2.png", 
              correct: "B" 
            }
          ]
        },
        {
          name: "Within-Within",
          questions: [
            { 
              id: "ww1", 
              frameA: "stimuli/temporal/Planes/Within-Within/Planes_W6_1.png", 
              frameB: "stimuli/temporal/Planes/Within-Within/Planes_W6_2.png", 
              correct: "A" 
            },
            { 
              id: "ww2", 
              frameA: "stimuli/temporal/Planes/Within-Within/Planes_W7_2.png", 
              frameB: "stimuli/temporal/Planes/Within-Within/Planes_W7_1.png", 
              correct: "B" 
            }
          ]
        }
      ],
      
      // 3-AFC问题
      afcQuestions: [
        { 
          id: "a1", 
          question: "谁不在小屋内？", 
          options: [
            { id: "A", image: "stimuli/afc/Planes/q1/car1.png" },
            { id: "B", image: "stimuli/afc/Planes/q1/car2.png" },
            { id: "C", image: "stimuli/afc/Planes/q1/car3.png" }
          ], 
          correct: "A" 
        },
        { 
          id: "a2", 
          question: "谁在指挥灭火？", 
          options: [
            { id: "A", image: "stimuli/afc/Planes/q2/car.png" },
            { id: "B", image: "stimuli/afc/Planes/q2/plane.png" },
            { id: "C", image: "stimuli/afc/Planes/q2/plane2.png" }
          ], 
          correct: "B" 
        },
        { 
          id: "a3", 
          question: "谁掉进了水里？", 
          options: [
            { id: "A", image: "stimuli/afc/Planes/q3/car.png" },
            { id: "B", image: "stimuli/afc/Planes/q3/plane2.png" },
            { id: "C", image: "stimuli/afc/Planes/q3/plane1.png" }
          ], 
          correct: "C" 
        }
      ]
    }
  ],
  
  // Netlify表单配置
  netlifyForm: {
    name: "memory-task-pilot",
    honeypotField: "bot-field"
  },
  
  // 实验说明
  instructions: {
    consentTitle: "视觉记忆心理学实验",
    consentText: "实验参与前请仔细阅读以下内容...",
    videoPhase: "视频观看阶段",
    testPhase: "测试阶段"
  }
};

// 导出配置（如果需要模块化）
if (typeof module !== 'undefined' && module.exports) {
  module.exports = EXPERIMENT_CONFIG;
}