window.portfolio = {
  "hero": [
    {
      "id": "under-the-fuze",
      "label": "VR 毕业设计 · 全国总决赛三等奖",
      "art": "video/fuze-environment.mp4",
      "style": "film"
    },
    {
      "id": "industrial-robot",
      "title": "东大思政 MR",
      "label": "工业机械臂 · PBR 材质",
      "style": "model"
    },
    {
      "id": "jinggangshan",
      "label": "井冈山 · Unity 场景与 VR 交互",
      "style": "courtyard"
    }
  ],
  "featured": [
    {
      "id": "unity",
      "name": "Unity / VR 开发",
      "scene": "under-the-fuze",
      "ids": [
        "spatial-puzzle",
        "jinggangshan",
        "under-the-fuze",
        "shenyang-lab"
      ]
    },
    {
      "id": "art",
      "name": "三维美术",
      "scene": "industrial-robot",
      "ids": [
        "industrial-robot",
        "tea-exhibition",
        "fire-animation",
        "pbr-lantern"
      ]
    }
  ],
  "projects": [
    {
      "id": "under-the-fuze",
      "title": "引信之下",
      "desc": "以第一人称视角走进户外场景，对比数字人绿幕素材和导入 VR 场景后的效果。",
      "context": "VR 毕业设计 · 全国总决赛三等奖",
      "tech": [
        "VR",
        "场景呈现",
        "空间交互"
      ],
      "cover": "img/fuze-environment.webp",
      "groups": [
        "vr"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/fuze-environment.webp",
          "tab": "场景截图",
          "cap": "户外场景 · 第一人称画面"
        },
        {
          "type": "vid",
          "src": "video/fuze-environment.mp4",
          "tab": "场景实录",
          "cap": "参赛版 · VR 场景片段",
          "poster": "img/fuze-environment.webp"
        },
        {
          "type": "img",
          "src": "img/fuze-avatar.webp",
          "tab": "参赛版数字人",
          "cap": "数字人模型 · 参赛版画面"
        },
        {
          "type": "vid",
          "src": "video/fuze-avatar-green.mp4",
          "tab": "绿幕数字人",
          "cap": "绿幕数字人 · 15 秒静音",
          "poster": "img/fuze-avatar-green-cover.webp"
        },
        {
          "type": "img",
          "src": "img/fuze-display-layout.webp",
          "cap": "展板排版示意"
        }
      ],
      "role": "负责项目整体制作，涵盖数字人建模、VR 场景搭建、界面展示，以及模型制作与导入。",
      "result": "2026 年第十四届全国大学生数字媒体科技作品及创意竞赛全国总决赛三等奖。"
    },
    {
      "id": "industrial-robot",
      "title": "东大思政 MR · 工业机械臂",
      "desc": "从结构搭建到 PBR 材质，展示 MR 项目中工业机械臂的两版资产。",
      "tech": [
        "Maya",
        "MR",
        "Substance Painter",
        "UV"
      ],
      "cover": "img/robot-cover.webp",
      "groups": [
        "3d",
        "vr"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/robot-cover.webp",
          "cap": "机械臂 · 材质效果"
        },
        {
          "type": "img",
          "src": "img/mr-arm1.jpg",
          "cap": "第一版 · 线框与模型"
        },
        {
          "type": "img",
          "src": "img/mr-arm2.jpg",
          "cap": "第二版 · UV 布局与材质过程"
        }
      ],
      "headline": "为 MR 场景制作可复用的硬表面资产",
      "context": "2025.12 · 沈阳启原科技有限公司",
      "role": "负责机械臂与福建舰航母两项核心模型的搭建及优化，使用 Maya 还原结构。当前案例展示机械臂部分。",
      "process": "在 Maya 中搭建机械结构并整理 UV，在 Substance 3D Painter 中制作金属与深色部件的材质。",
      "result": "可查看第一版线框和模型，以及第二版 UV 布局与着色结果。"
    },
    {
      "id": "jinggangshan",
      "title": "《八角楼前薯香暖》",
      "desc": "使用 Unity 复现八角楼场景，围绕“三大纪律八项注意”设计 VR 体验。",
      "tech": [
        "Unity",
        "场景",
        "三维复现"
      ],
      "cover": "img/jinggangshan-cover.webp",
      "groups": [
        "vr",
        "unity"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/jinggangshan-cover.webp",
          "cap": "八角楼 · VR 第一视角"
        },
        {
          "type": "vid",
          "src": "video/jinggangshan-preview.mp4",
          "cap": "VR 实操片段",
          "poster": "img/jinggangshan-cover.webp",
          "previewSeconds": 28
        },
        {
          "type": "img",
          "src": "img/jinggangshan.jpg",
          "cap": "井冈山 · 场景展示"
        },
        {
          "type": "vid",
          "src": "video/v-jinggangshan.mp4",
          "cap": "项目完整演示",
          "poster": "img/jinggangshan-cover.webp"
        }
      ],
      "context": "2025.07–2025.08 · 井冈山 VR",
      "role": "负责 Unity 场景搭建与 VR 交互内容开发。",
      "process": "围绕「三大纪律 · 八项注意」组织体验内容，结合八角楼场景、人物与任务交互。",
      "result": "VR 第一视角实录与场景图。"
    },
    {
      "id": "spatial-puzzle",
      "title": "空间解谜 Demo",
      "desc": "旋转场景中的建筑部件，重新连接可行走路径。用 Unity 和 C# 实现节点更新与角色寻路。",
      "tech": [
        "Unity",
        "C#",
        "BFS 寻路",
        "关卡设计"
      ],
      "cover": "img/spatial-cover.webp",
      "groups": [
        "unity"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/spatial-cover.webp",
          "cap": "空间解谜 · 关卡白盒"
        },
        {
          "type": "vid",
          "src": "video/spatial-preview.mp4",
          "cap": "旋转场景与寻路",
          "poster": "img/spatial-cover.webp",
          "previewSeconds": 27
        },
        {
          "type": "vid",
          "src": "video/v-monument.mp4",
          "cap": "交互与关卡演示",
          "poster": "img/spatial-cover.webp"
        }
      ],
      "headline": "旋转建筑，让断开的道路重新连通",
      "context": "Unity 交互原型",
      "role": "实现建筑组件的旋转和拖拽，更新可行走节点的连接关系，并实现点击寻路。",
      "process": "旋转或拖拽建筑组件后，C# 依据新结构更新可行走节点的连通关系，通过广度优先搜索（BFS）查找路径。关卡从白盒几何体开始迭代。",
      "result": "多关卡运行演示，展示旋转、路径重连和角色移动。"
    },
    {
      "id": "glucose-training",
      "title": "动态血糖监测仪 · 虚拟仿真",
      "desc": "医疗虚拟仿真（VR 版 + PC 版）：血糖仪安装 / 交互教学流程，提供两版操作演示。",
      "tech": [
        "Unity",
        "虚拟仿真",
        "医疗"
      ],
      "cover": "img/glucose-cover.webp",
      "groups": [
        "vr",
        "unity"
      ],
      "media": [
        {
          "type": "vid",
          "src": "video/glucose-pc-preview.mp4",
          "cap": "PC 版 · 操作片段"
        },
        {
          "type": "vid",
          "src": "video/glucose-vr-preview.mp4",
          "cap": "VR 版 · 第一视角片段",
          "poster": "img/glucose-vr-cover.webp"
        },
        {
          "type": "vid",
          "src": "video/v-glucose.mp4",
          "cap": "血糖仪虚拟仿真 · 演示 · 完整版"
        },
        {
          "type": "vid",
          "src": "video/v-glucose-vr.mp4",
          "cap": "VR 版 · 演示 · 完整版",
          "poster": "img/glucose-vr-cover.webp"
        }
      ],
      "headline": "在虚拟环境里演练设备安装",
      "context": "PC 与 VR 教学仿真",
      "process": "将血糖监测仪安装流程组织成分步练习。PC 版以界面提示引导操作，VR 版在虚拟场景里呈现器材交互。",
      "result": "PC、VR 两版演示，可分别查看界面流程和第一视角操作。"
    },
    {
      "id": "fire-animation",
      "title": "固多金防火动画",
      "desc": "用三维动画展示灭火装置和螺母部件的运动，让观众看清零件之间的配合。",
      "tech": [
        "三维动画",
        "场景",
        "水体"
      ],
      "cover": "img/guduojin-showcase.webp",
      "groups": [
        "animation",
        "3d"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/guduojin-showcase.webp",
          "cap": "固多金 · 动画成片截图",
          "tab": "成片截图"
        },
        {
          "type": "vid",
          "src": "video/guduojin-preview.mp4",
          "cap": "片头与产品展示 · 15 秒无声预览",
          "tab": "15 秒预览",
          "poster": "img/guduojin-showcase.webp",
          "previewSeconds": 15
        },
        {
          "type": "img",
          "src": "img/anim-guduojin.jpg",
          "cap": "防火动画 · 制作过程"
        },
        {
          "type": "vid",
          "src": "video/v-guduojin.mp4",
          "cap": "防火动画演示",
          "tab": "完整演示"
        }
      ],
      "role": "独立完成三期动画制作。",
      "context": "2025.06–2025.12 · 三维动画",
      "result": "项目片头、灭火装置演示、螺母拆解与组装三部动画。"
    },
    {
      "id": "shenyang-lab",
      "title": "天玛智控 · 智能开采技术可视化营销平台",
      "desc": "用 Unity 开发人物移动、首页交互与动态界面，让用户在浏览场景时可以收藏内容。",
      "tech": [
        "Unity",
        "三维",
        "动画"
      ],
      "cover": "img/shenyang-platform.webp",
      "groups": [
        "3d",
        "unity"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/shenyang-platform.webp",
          "cap": "天玛智控 · 平台运行画面",
          "tab": "运行画面"
        },
        {
          "type": "vid",
          "src": "video/shenyang-preview.mp4",
          "cap": "首页与界面交互 · 15 秒无声预览",
          "tab": "15 秒预览",
          "poster": "img/shenyang-platform.webp",
          "previewSeconds": 15
        },
        {
          "type": "img",
          "src": "img/sy-project.jpg",
          "cap": "项目经历"
        },
        {
          "type": "img",
          "src": "img/sy-make1.jpg",
          "cap": "制作过程 1"
        },
        {
          "type": "img",
          "src": "img/sy-make2.jpg",
          "cap": "动画制作"
        },
        {
          "type": "vid",
          "src": "video/v-shenyang.mp4",
          "cap": "运行演示",
          "tab": "完整演示"
        }
      ],
      "context": "2025.04 · 沈阳创新设计研究院有限公司",
      "role": "负责人物移动与动画、动态 UI、首页交互，以及收藏夹动态添加和存储库实时更新。",
      "result": "可运行的交互场景，支持动态添加收藏内容和实时更新存储库。"
    },
    {
      "id": "industrial-assets",
      "title": "自动化产线工艺过程及风险防范",
      "desc": "为虚拟产线制作控制柜、安全禁令宣传板等场景资产，展示 Maya 建模与 PBR 材质。",
      "tech": [
        "Maya",
        "工业资产",
        "PBR"
      ],
      "cover": "img/junhuo-12.jpg",
      "groups": [
        "3d"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/junhuo-12.jpg",
          "cap": "场景资产 · 控制柜"
        },
        {
          "type": "img",
          "src": "img/junhuo-09.jpg",
          "cap": "场景资产 · 托盘材质"
        }
      ],
      "role": "负责控制柜、叉车外观、安全禁令宣传板等模型的制作与优化。完成产线中使用的空弹体及其运输托盘模型。",
      "process": "在 Maya 中制作硬表面模型，配套输出颜色、法线、金属度、环境光遮蔽与粗糙度贴图。",
      "context": "2026.05–2026.07 · 沈阳至原教育科技有限公司"
    },
    {
      "id": "tea-exhibition",
      "title": "非遗制茶文化展馆",
      "desc": "围绕制茶文化安排展厅布局，用展板、触控屏和灯光引导参观路线。",
      "tech": [
        "3D 建模",
        "场景设计",
        "空间构成"
      ],
      "cover": "img/tea-gallery.webp",
      "groups": [
        "3d"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/tea-gallery.webp",
          "cap": "非遗制茶文化展馆 · 展厅内景",
          "tab": "展厅内景"
        },
        {
          "type": "vid",
          "src": "video/teahall-preview.mp4",
          "cap": "展厅漫游 · 15 秒无声预览",
          "tab": "15 秒预览",
          "poster": "img/tea-gallery.webp",
          "previewSeconds": 15
        },
        {
          "type": "img",
          "src": "img/3d-hall.jpg",
          "cap": "非遗制茶文化展馆 · 最终展示",
          "tab": "展馆全貌"
        },
        {
          "type": "img",
          "src": "img/3d-hall-white.jpg",
          "cap": "展馆白模"
        },
        {
          "type": "img",
          "src": "img/3d-hall-design.jpg",
          "cap": "设计图"
        },
        {
          "type": "vid",
          "src": "video/v-teahall.mp4",
          "cap": "展馆漫游演示",
          "tab": "完整演示"
        }
      ],
      "context": "场景设计 · 三维建模",
      "role": "设计展厅布局，搭建展馆模型，布置展板、触控屏和灯光。",
      "result": "展馆漫游视频、空间设计图和白模。"
    },
    {
      "id": "pbr-lantern",
      "title": "中式灯具 · PBR 材质",
      "desc": "用一盏中式灯具练习 PBR 材质，对比玻璃的透光效果与金属边缘的高光。",
      "tech": [
        "Maya",
        "Substance Painter",
        "渲染"
      ],
      "cover": "img/pbr-deng.jpg",
      "groups": [
        "3d"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/pbr-deng.jpg",
          "cap": "中式灯具 · 材质渲染"
        }
      ],
      "context": "Maya · Substance Painter",
      "role": "用 Maya 搭建灯具模型，在 Substance Painter 中制作材质。",
      "result": "灯具多角度渲染图。"
    },
    {
      "id": "unity-lighting",
      "title": "后处理画面渲染 · Unity 室内场景",
      "desc": "Unity 室内场景搭建 + 后处理渲染链（Bloom / 色调映射等），含材质、植被资产与 Demo 演示。",
      "tech": [
        "Unity",
        "后处理",
        "室内场景"
      ],
      "cover": "img/postprocess-ref.jpg",
      "groups": [
        "3d",
        "unity"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/postprocess-ref.jpg",
          "cap": "场景参考 / 渲染"
        },
        {
          "type": "vid",
          "src": "video/v-postprocess.mp4",
          "cap": "后处理画面渲染 Demo"
        }
      ]
    },
    {
      "id": "character-rigging",
      "title": "三维动画 · 人体骨骼绑定与 IK 涂权重",
      "desc": "人物模型骨骼绑定，IK 控制与权重绘制，覆盖动画绑定核心管线。",
      "tech": [
        "骨骼绑定",
        "IK",
        "权重"
      ],
      "cover": "img/character-rigging.jpg",
      "groups": [
        "animation"
      ],
      "media": [
        {
          "type": "vid",
          "src": "video/v-rig.mp4",
          "cap": "人体绑骨 · IK 涂权重"
        }
      ]
    },
    {
      "id": "pbr-dagger",
      "title": "PBR 材质练习 · 金属道具",
      "desc": "展示硬表面道具的拓扑、烘焙与金属材质表现。",
      "tech": [
        "Maya",
        "Substance Painter",
        "PBR"
      ],
      "cover": "img/pbr-dao.jpg",
      "groups": [
        "3d"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/pbr-dao.jpg",
          "cap": "PBR 流程 · 刀（匕首）"
        }
      ]
    },
    {
      "id": "tank-rendering",
      "title": "渲染对比 · 储罐",
      "desc": "相同渲染环境下「白模 vs 贴图」对比，并拆解环境光遮蔽 AO、Normal 法线、World Space Normal，展示对 PBR 原理的理解。",
      "tech": [
        "PBR",
        "AO",
        "法线"
      ],
      "cover": "img/render-storage.jpg",
      "groups": [
        "3d"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/render-storage.jpg",
          "cap": "渲染对比 · 储罐"
        }
      ]
    },
    {
      "id": "shoe-material",
      "title": "材质落地 · 鞋",
      "desc": "Substance 绘制布料 / 橡胶材质，导出后在 Unity 中的效果对比，验证材质真正可进引擎落地。",
      "tech": [
        "Substance",
        "Unity",
        "材质"
      ],
      "cover": "img/render-shoe.jpg",
      "groups": [
        "3d",
        "unity"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/render-shoe.jpg",
          "cap": "材质落地 · 鞋"
        }
      ]
    },
    {
      "id": "pixel-shooter",
      "title": "像素射击 · 角色动画状态机",
      "desc": "Unity 课程 Demo。通过 Animator 和动画事件连接角色的移动、瞄准等动画状态。",
      "tech": [
        "Unity",
        "状态机",
        "动画事件"
      ],
      "cover": "img/vid-zhanshu.jpg",
      "groups": [
        "unity",
        "animation"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/pixel-statema.jpg",
          "cap": "动画状态机"
        },
        {
          "type": "img",
          "src": "img/pixel-event.jpg",
          "cap": "动画事件"
        },
        {
          "type": "img",
          "src": "img/vid-zhanshu.jpg",
          "cap": "战术先锋 · 游戏画面"
        },
        {
          "type": "vid",
          "src": "video/v-zhanshu.mp4",
          "cap": "战术先锋 Demo"
        }
      ]
    },
    {
      "id": "motion-interaction",
      "title": "虚拟现实体感交互",
      "desc": "VR 体感交互 Demo：通过姿态传感器采集人体动作数据，串口传入 Unity 驱动虚拟场景中的交互反馈，实现「现实动作 → 虚拟角色」的实时映射。",
      "tech": [
        "Unity",
        "姿态传感",
        "硬件交互",
        "实时映射"
      ],
      "cover": "img/vid-tigan.jpg",
      "groups": [
        "vr",
        "unity"
      ],
      "media": [
        {
          "type": "vid",
          "src": "video/v-tigan.mp4",
          "cap": "虚拟现实体感交互 · 演示"
        }
      ]
    },
    {
      "id": "mushroom-vr",
      "title": "VR 采菇大冒险《采菇人的试炼》",
      "desc": "科普教育 VR 游戏（Unity + SteamVR）：以蘑菇辨识 / 生态保护为核心，含世界观、剧情分支、渐进式学习、成就系统与评估体系，可运行成品。",
      "tech": [
        "Unity",
        "SteamVR",
        "科普设计"
      ],
      "cover": "img/vid-caigu.jpg",
      "groups": [
        "vr",
        "unity"
      ],
      "media": [
        {
          "type": "vid",
          "src": "video/v-mushroom.mp4",
          "cap": "VR 采菇大冒险 · 演示"
        }
      ]
    },
    {
      "id": "vehicle-controls",
      "title": "坦克载具控制系统",
      "desc": "Unity 载具交互练习，展示虚拟载具的移动、相机切换与控制反馈。",
      "tech": [
        "Unity",
        "载具控制",
        "交互"
      ],
      "cover": "img/vid-tanke.jpg",
      "groups": [
        "unity"
      ],
      "media": [
        {
          "type": "vid",
          "src": "video/v-tank.mp4",
          "cap": "坦克载具控制系统 Demo"
        }
      ]
    },
    {
      "id": "ar-detection",
      "title": "计算机图形图像制作 · AR 地面识别",
      "desc": "AR 地面识别 Demo，图像图形学实践，含动画 K 帧。",
      "tech": [
        "AR",
        "图形学",
        "K 帧"
      ],
      "cover": "img/cg-kframe.jpg",
      "groups": [
        "vr",
        "unity"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/cg-kframe.jpg",
          "cap": "动画 K 帧"
        },
        {
          "type": "vid",
          "src": "video/v-ar.mp4",
          "cap": "AR 地面识别 Demo"
        }
      ]
    },
    {
      "id": "comfyui",
      "title": "ComfyUI 工作流 · 艺术构成渲染链",
      "desc": "基于 ComfyUI 的节点式 AI 图像生成工作流，搭建立体 / 光影 / 构图可控的渲染链。",
      "tech": [
        "ComfyUI",
        "Stable Diffusion",
        "工作流"
      ],
      "cover": "img/ai-workflow.jpg",
      "groups": [
        "other"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/ai-workflow.jpg",
          "cap": "ComfyUI 工作流 · 艺术构成渲染链"
        }
      ]
    },
    {
      "id": "spring-poster",
      "title": "大广赛 · POP MART 春日主题海报",
      "desc": "AIGC 广告创作：以 POP MART 品牌与春日「好雨知时节」古诗为主题生成二次元广告海报，用于真实参赛命题。",
      "tech": [
        "ComfyUI",
        "AIGC",
        "广告设计"
      ],
      "cover": "img/ai-poster1.jpg",
      "groups": [
        "other"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/ai-poster1.jpg",
          "cap": "POP MART 春日海报 1"
        },
        {
          "type": "img",
          "src": "img/ai-poster2.jpg",
          "cap": "POP MART 春日海报 2"
        }
      ]
    },
    {
      "id": "team-workflow",
      "title": "团队协作 · 项目流程",
      "desc": "VR 急救模拟训练系统 4 周开发甘特图、人员分工与 Git 协作，体现项目规划与团队协作能力。",
      "tech": [
        "甘特图",
        "人员分工",
        "Git"
      ],
      "cover": "img/team-gantt.jpg",
      "groups": [
        "other",
        "vr"
      ],
      "media": [
        {
          "type": "img",
          "src": "img/team-gantt.jpg",
          "cap": "开发甘特图（4 周计划）"
        },
        {
          "type": "img",
          "src": "img/team-role.jpg",
          "cap": "人员分工"
        },
        {
          "type": "img",
          "src": "img/team-git.jpg",
          "cap": "Git 项目工作"
        }
      ]
    },
    {
      "id": "character-showcase",
      "title": "陈千语 · 角色展示",
      "desc": "二次元角色《陈千语》展示短片（2K 分辨率），包含角色造型与演出表现。",
      "tech": [
        "二次元",
        "角色展示",
        "风格化"
      ],
      "cover": "img/chenqianyu.jpg",
      "groups": [
        "animation"
      ],
      "media": [
        {
          "type": "vid",
          "src": "video/v-chenqianyu.mp4",
          "cap": "陈千语 · 角色展示"
        }
      ]
    }
  ],
  "journeys": [
    {
      "time": "2026.10 — 2026.12",
      "org": "沈阳启原科技有限公司",
      "title": "全景展馆与《灯火大营救》大空间 VR",
      "project": null,
      "tasks": [
        [
          "展馆制作",
          "制作郭永怀事迹陈列馆、百色起义纪念馆等展馆的 PC 版全景内容。"
        ],
        [
          "小程序适配",
          "把东北烈士纪念馆、沂蒙红嫂纪念馆等展馆的 PC 版全景移植到小程序 Web 端。"
        ],
        [
          "大空间 VR",
          "为《灯火大营救》中的村民、游击队员等角色制作配音，完成村民、通讯员等角色的动作，并采集和制作部分场景音效。"
        ],
        [
          "全景拍摄",
          "赴东方航天港指控中心、胶东抗大精神教育基地等地实拍全景。"
        ]
      ]
    },
    {
      "time": "2026.05 — 2026.07",
      "org": "沈阳至原教育科技有限公司",
      "title": "自动化产线工艺过程及风险防范",
      "desc": "负责制作与优化控制柜、叉车外观、安全禁令宣传板等场景模型，使用 Maya 还原模型细节。负责制作空弹体及其运输托盘等关键流程模型。",
      "project": "industrial-assets"
    },
    {
      "time": "2025.12",
      "org": "沈阳启原科技有限公司",
      "title": "东大思政 MR",
      "desc": "负责机械臂、福建舰航母两项核心模型的搭建与优化，使用 Maya 进行高精度还原。",
      "project": "industrial-robot"
    },
    {
      "time": "2025.07.26 — 2025.08.03",
      "org": "全国青少年井冈山革命传统教育基地中心",
      "title": "VR 虚拟体验《八角楼前薯香暖》",
      "desc": "参与革命传统教育培训，同期制作 VR 虚拟体验项目《八角楼前薯香暖》。以纪念三大纪律八项注意为核心，使用 Unity 完成 VR 场景搭建与交互内容开发。",
      "project": "jinggangshan"
    },
    {
      "time": "2025.06 — 2025.12",
      "org": "VR + 国防教育展教虚拟仿真实验教学中心",
      "title": "固多金防火动画",
      "desc": "分三期独立制作项目片头、灭火装置演示动画和螺母部件拆装动画。",
      "project": "fire-animation"
    },
    {
      "time": "2025.04",
      "org": "沈阳创新设计研究院有限公司",
      "title": "天玛智控 · 智能开采技术可视化营销平台",
      "desc": "使用 Unity 开发平台功能，制作人物移动与动画、动态 UI 和场景首页交互，实现收藏夹内容动态添加与存储库实时更新。",
      "project": "shenyang-lab"
    }
  ],
  "awards": [
    {
      "id": "national-first",
      "grade": "全国一等奖",
      "year": "2025",
      "name": "第十三届全国大学生数字媒体科技作品及创意竞赛",
      "work": "《海空卫士》",
      "files": [
        [
          "img/award-guo1-2025.jpg",
          "全国总决赛一等奖证书"
        ]
      ],
      "thumbnail": "img/award-thumb-national-first.webp"
    },
    {
      "id": "national-second-2026",
      "grade": "全国二等奖",
      "year": "2026",
      "name": "第十四届全国大学生数字媒体科技作品及创意竞赛",
      "work": "《铸剑长空，强国有我》",
      "files": [
        [
          "img/award-national-second-2026.jpg",
          "全国总决赛二等奖证书"
        ]
      ],
      "thumbnail": "img/award-thumb-national-second-2026.webp"
    },
    {
      "id": "fuze-award",
      "grade": "全国三等奖",
      "year": "2026",
      "name": "第十四届全国大学生数字媒体科技作品及创意竞赛",
      "work": "《引信之下》",
      "files": [
        [
          "img/award-fuze-2026.jpg",
          "全国总决赛三等奖证书"
        ]
      ],
      "project": "under-the-fuze",
      "thumbnail": "img/award-thumb-fuze-award.webp",
      "legacyIds": [
        "regional-media"
      ]
    },
    {
      "id": "national-luding-2026",
      "grade": "全国三等奖",
      "year": "2026",
      "name": "第十四届全国大学生数字媒体科技作品及创意竞赛",
      "work": "《飞渡泸定》",
      "files": [
        [
          "img/award-cmit-410389.jpg",
          "全国总决赛三等奖证书"
        ]
      ],
      "thumbnail": "img/award-thumb-national-luding-2026.webp"
    },
    {
      "id": "national-blade-2026",
      "grade": "全国三等奖",
      "year": "2026",
      "name": "第十四届全国大学生数字媒体科技作品及创意竞赛",
      "work": "《剑刃环域》",
      "files": [
        [
          "img/award-cmit-413100.jpg",
          "全国总决赛三等奖证书"
        ]
      ],
      "thumbnail": "img/award-thumb-national-blade-2026.webp"
    },
    {
      "id": "xr-first-2026",
      "grade": "省级一等奖",
      "year": "2026",
      "name": "辽宁省大学生创业计划竞赛",
      "work": "《XR大国重器——航母系列沉浸式国防教育文创产品》",
      "certificatePdf": "certificates/xr-first-2026.pdf",
      "files": [
        [
          "img/award-xr-first-2026-p1.webp",
          "获奖证书内页"
        ],
        [
          "img/award-xr-first-2026-p2.webp",
          "竞赛证书封面"
        ]
      ],
      "thumbnail": "img/award-thumb-xr-first-2026.webp"
    },
    {
      "id": "national-third-2025",
      "grade": "全国三等奖",
      "year": "2025",
      "name": "第十三届全国大学生数字媒体科技作品及创意竞赛",
      "files": [
        [
          "img/award-guo3-2025.jpg",
          "全国总决赛三等奖证书"
        ]
      ],
      "thumbnail": "img/award-thumb-national-third-2025.webp",
      "work": "《肩上的星火》"
    },
    {
      "id": "national-third-2024",
      "grade": "全国三等奖",
      "year": "2024",
      "name": "第十二届全国大学生数字媒体科技作品及创意竞赛",
      "files": [
        [
          "img/award-guo3-2024.jpg",
          "全国总决赛三等奖证书"
        ]
      ],
      "thumbnail": "img/award-thumb-national-third-2024.webp",
      "work": "《遇知音》——古琴非遗虚拟小游戏"
    },
    {
      "id": "vr-awards-2024",
      "grade": "省级一、二、三等奖",
      "year": "2024",
      "name": "第三届辽宁省虚拟现实与新媒体创新设计大赛",
      "files": [
        [
          "img/award-sheng1-2024.jpg",
          "一等奖 ·《歼15——飞鲨启航》"
        ],
        [
          "img/award-sheng2-2024.jpg",
          "二等奖 ·《非遗制茶文化展馆》"
        ],
        [
          "img/award-sheng3-2024.jpg",
          "三等奖 ·《枪械战斗演示》"
        ]
      ],
      "thumbnail": "img/award-thumb-vr-awards-2024.webp"
    },
    {
      "id": "ad-award",
      "grade": "辽宁赛区三等奖",
      "year": "2025",
      "name": "第十七届全国大学生广告艺术大赛",
      "thumbnail": "img/award-thumb-ad-award.webp",
      "files": [
        [
          "img/award-ad-regional-2025.jpg",
          "辽宁赛区三等奖证书"
        ]
      ]
    },
    {
      "id": "certificate-internship-2025",
      "grade": "实习证书",
      "year": "2025",
      "name": "沈阳启原科技有限公司",
      "work": "东大思政 MR 实习",
      "category": "practice",
      "files": [
        [
          "img/award-internship-2025.jpg",
          "实习证书"
        ]
      ],
      "thumbnail": "img/award-thumb-certificate-internship-2025.webp"
    },
    {
      "id": "certificate-jinggang-exhibit",
      "grade": "入选好课题成果展",
      "year": "2026",
      "name": "2025 年全国大学生暑期社会实践专项行动",
      "work": "《“星火征程”——井冈山革命故事虚拟现实演绎课程设计》",
      "category": "practice",
      "files": [
        [
          "img/award-jinggang-exhibit-2026.jpg",
          "好课题成果展入选证书 · 2026 年 4 月颁发"
        ]
      ],
      "thumbnail": "img/award-thumb-certificate-jinggang-exhibit.webp"
    },
    {
      "id": "certificate-jinggang-completion",
      "grade": "结业证书",
      "year": "2025",
      "name": "“井冈情·中国梦”全国大学生暑期社会实践专项行动（第五期）",
      "category": "practice",
      "files": [
        [
          "img/award-jinggang-completion-2025.jpg",
          "暑期社会实践结业证书"
        ]
      ],
      "thumbnail": "img/award-thumb-certificate-jinggang-completion.webp"
    },
    {
      "id": "certificate-volunteer-2025",
      "grade": "志愿服务证明",
      "year": "2025",
      "name": "辽宁新意云文化科技有限公司",
      "work": "艺术展览开幕式志愿服务",
      "category": "practice",
      "files": [
        [
          "img/award-volunteer-2025.jpg",
          "志愿者服务证明"
        ]
      ],
      "thumbnail": "img/award-thumb-certificate-volunteer-2025.webp"
    },
    {
      "id": "certificate-culture-2025",
      "grade": "活动荣誉",
      "year": "2025",
      "name": "高校“礼敬中华优秀传统文化”宣传教育活动",
      "work": "“国学小达人”",
      "category": "practice",
      "files": [
        [
          "img/award-culture-2025.jpg",
          "活动证明"
        ]
      ],
      "thumbnail": "img/award-thumb-certificate-culture-2025.webp"
    }
  ],
  "contact": {
    "email": "3360885586@qq.com",
    "phone": "13988391091"
  }
};
