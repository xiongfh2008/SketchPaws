
export type Language = 'en' | 'zh' | 'ja' | 'es' | 'pt' | 'he';

export const translations = {
  en: {
    nav: {
      home: "Home",
      create: "Create",
      studio: "Studio",
      aiStudio: "AI Studio",
      handDrawn: "Hand-Drawn",
      pricing: "Pricing",
      dashboard: "My Dashboard",
      profile: "My Profile",
      login: "Login",
      logout: "Logout"
    },
    processing: {
      step1: "Analyzing image...",
      step2: "Identifying subject...",
      step3: "Applying strokes...",
      step4: "Adding shading...",
      step5: "Finalizing details..."
    },
    worker: {
      ready: "Sketch Ready! Your {style} is finished.",
      failed: "Task Failed: {error}. Credits refunded.",
      refundDesc: "Refund: Generation Failed"
    },
    hero: {
      title: "Turn Pet Photos into Art instantly.",
      subtitle: "Create stunning pencil, charcoal, and watercolor sketches of your pets with our advanced AI, or commission a professional artist.",
      startBtn: "Start Creating",
      commissionBtn: "Commission Artist",
      howItWorks: "How It Works",
      howSubtitle: "From photo to frame in three simple steps",
      step1Title: "Upload Photo",
      step1Desc: "Choose a clear photo of your pet.",
      step2Title: "Select Style",
      step2Desc: "Choose from Pencil, Charcoal, or Watercolor.",
      step3Title: "Download",
      step3Desc: "Get high-res results in seconds.",
      recentCreations: "Community Gallery",
      readyTitle: "Ready to immortalize your pet?",
      readySubtitle: "Join thousands of happy pet owners who have turned their furry friends into beautiful art.",
      getStartedFree: "Get Started for Free",
      compareOriginal: "Original Photo",
      compareSketch: "AI Sketch",
      stylesTitle: "Choose Your Artistic Style",
      stylesSubtitle: "From classic charcoal to vibrant watercolors"
    },
    footer: {
      about: "About Us",
      terms: "Terms of Service",
      privacy: "Privacy Policy",
      admin: "Admin Access",
      rights: "All rights reserved."
    },
    generate: {
      title: "AI Studio",
      subtitle: "Upload a photo and watch the magic happen.",
      sourceImage: "Source Image",
      style: "Art Style",
      resolution: "Resolution",
      ratio: "Canvas Ratio",
      customPrompt: "Additional Details",
      optional: "Optional",
      promptPlaceholder: "e.g., Make it look like a vintage poster, add a party hat...",
      ratios: {
        square: "Square (1:1)",
        portrait: "Mobile Wallpaper (9:16)",
        landscape: "Desktop Wallpaper (16:9)",
        tablet: "Tablet (3:4)"
      },
      available: "Available Credits",
      cost: "Cost",
      btnGenerate: "Generate Sketch",
      btnProcessing: "Drawing...",
      download: "Download Image",
      startOver: "Start Over",
      clickUpload: "Click or Drag to upload photo",
      cropTitle: "Adjust Photo",
      cropDrag: "Drag to move",
      cropConfirm: "Confirm Crop",
      cropCancel: "Cancel"
    },
    pricing: {
      title: "Simple, Transparent Pricing",
      subtitle: "Buy credits, use them whenever you want. No subscriptions.",
      popular: "Most Popular",
      buyNow: "Buy Now",
      feature1: "Valid forever",
      feature2: "High-resolution downloads",
      feature3: "Commercial use",
      credits: "Credits"
    },
    handDrawn: {
      title: "Commission an Artist",
      subtitle: "Get a bespoke, hand-drawn portrait by our verified artists.",
      uploadLabel: "Upload Reference Photo",
      reqLabel: "Special Requests",
      reqPlaceholder: "e.g. Please add a bowtie, or focus on the eyes...",
      totalCost: "Total Cost",
      serviceName: "Premium Hand-Drawn Service",
      btnPlaceOrder: "Place Order"
    },
    dashboard: {
      title: "My Studio",
      balance: "Balance",
      topUp: "Top Up",
      tabAi: "AI Generations",
      tabHand: "Commission Orders",
      tabWallet: "Wallet & History",
      noTasks: "No sketches yet.",
      createFirst: "Create your first one",
      processing: "Processing...",
      save: "Save",
      viewArt: "View Art",
      orderId: "Order ID",
      date: "Date",
      status: "Status",
      action: "Action",
      noOrders: "No commission orders found.",
      currentBalance: "Current Balance",
      totalSpent: "Total Spent",
      history: "Transaction History",
      type: "Type",
      desc: "Description",
      amount: "Amount"
    },
    result: {
      title: "Pet Portrait",
      back: "Back to Studio",
      share: "Share",
      shareTitle: "Check out this sketch of my pet!",
      download: "Download High-Res",
      copied: "Link copied!"
    },
    auth: {
      signInTitle: "Sign in to SketchPaws",
      continueGoogle: "Continue with Google",
      continueApple: "Continue with Apple",
      continueGuest: "Continue as Guest (Demo)",
      fullName: "Full Name",
      email: "Email address"
    },
    profile: {
      title: "My Profile",
      personalInfo: "Personal Information",
      updateBtn: "Update Profile",
      emailNote: "Email is used for login and notifications.",
      creditsHeld: "Credits Held",
      changeAvatar: "Change Avatar"
    },
    feedback: {
      btn: "Feedback",
      title: "Send Feedback",
      typeLabel: "Feedback Type",
      messageLabel: "Message",
      placeholder: "Tell us what you think or report a bug...",
      submitBtn: "Send Feedback",
      types: {
        bug: "Bug Report",
        feature: "Feature Request",
        other: "Other"
      }
    }
  },
  zh: {
    nav: {
      home: "首页",
      create: "创作",
      studio: "工作室",
      aiStudio: "AI 工作室",
      handDrawn: "人工手绘",
      pricing: "价格套餐",
      dashboard: "个人中心",
      profile: "账号设置",
      login: "登录",
      logout: "退出"
    },
    processing: {
      step1: "分析图片...",
      step2: "识别主体...",
      step3: "绘制线条...",
      step4: "添加阴影...",
      step5: "最终润色..."
    },
    worker: {
      ready: "绘制完成！您的 {style} 已就绪。",
      failed: "任务失败: {error}。点数已返还。",
      refundDesc: "退款: 生成失败"
    },
    hero: {
      title: "将爱宠照片瞬间变为艺术品",
      subtitle: "使用我们先进的 AI 创建令人惊叹的素描、炭笔画和水彩画，或者委托真正的艺术家为您创作。",
      startBtn: "开始创作",
      commissionBtn: "预约画师",
      howItWorks: "如何使用",
      howSubtitle: "简单三步，从照片到艺术品",
      step1Title: "上传照片",
      step1Desc: "选择一张清晰的宠物照片。",
      step2Title: "选择风格",
      step2Desc: "选择素描、炭笔或水彩风格。",
      step3Title: "下载保存",
      step3Desc: "几秒钟内获得高清结果。",
      recentCreations: "社区画廊",
      readyTitle: "准备好纪念您的爱宠了吗？",
      readySubtitle: "加入成千上万的快乐宠物主，将他们的毛孩子变成美丽的艺术品。",
      getStartedFree: "免费开始",
      compareOriginal: "原始照片",
      compareSketch: "AI 素描",
      stylesTitle: "选择您的艺术风格",
      stylesSubtitle: "从经典素描到绚丽水彩"
    },
    footer: {
      about: "关于我们",
      terms: "服务条款",
      privacy: "隐私政策",
      admin: "管理员入口",
      rights: "版权所有"
    },
    generate: {
      title: "AI 工作室",
      subtitle: "上传照片，见证奇迹时刻。",
      sourceImage: "原图",
      style: "艺术风格",
      resolution: "分辨率",
      ratio: "画布比例 / 用途",
      customPrompt: "额外细节描述",
      optional: "可选",
      promptPlaceholder: "例如：把它画得像复古海报，或者加个生日帽...",
      ratios: {
        square: "正方形 (1:1)",
        portrait: "手机壁纸 (9:16)",
        landscape: "桌面壁纸 (16:9)",
        tablet: "平板壁纸 (3:4)"
      },
      available: "当前余额",
      cost: "本次消耗",
      btnGenerate: "生成素描",
      btnProcessing: "绘制中...",
      download: "下载图片",
      startOver: "重新开始",
      clickUpload: "点击或拖拽上传图片",
      cropTitle: "调整照片",
      cropDrag: "拖动图片",
      cropConfirm: "确认裁剪",
      cropCancel: "取消"
    },
    pricing: {
      title: "简单透明的定价",
      subtitle: "购买点数，随时使用。无订阅捆绑。",
      popular: "最受欢迎",
      buyNow: "立即购买",
      feature1: "永久有效",
      feature2: "高清下载",
      feature3: "可商用",
      credits: "点数"
    },
    handDrawn: {
      title: "预约画师",
      subtitle: "获得由我们认证艺术家创作的定制手绘肖像。",
      uploadLabel: "上传参考照片",
      reqLabel: "特殊需求",
      reqPlaceholder: "例如：请加个领结，或者重点刻画眼睛...",
      totalCost: "总费用",
      serviceName: "高级手绘服务",
      btnPlaceOrder: "提交订单"
    },
    dashboard: {
      title: "我的工作室",
      balance: "余额",
      topUp: "充值",
      tabAi: "AI 作品",
      tabHand: "手绘订单",
      tabWallet: "钱包与记录",
      noTasks: "暂无作品。",
      createFirst: "创作第一个作品",
      processing: "处理中...",
      save: "保存",
      viewArt: "查看艺术品",
      orderId: "订单号",
      date: "日期",
      status: "状态",
      action: "操作",
      noOrders: "暂无手绘订单。",
      currentBalance: "当前余额",
      totalSpent: "总支出",
      history: "交易记录",
      type: "类型",
      desc: "描述",
      amount: "金额"
    },
    result: {
      title: "宠物肖像",
      back: "返回工作室",
      share: "分享",
      shareTitle: "快来看看我家毛孩子的素描！",
      download: "下载高清大图",
      copied: "链接已复制！"
    },
    auth: {
      signInTitle: "登录 SketchPaws",
      continueGoogle: "通过 Google 登录",
      continueApple: "通过 Apple 登录",
      continueGuest: "以访客身份体验 (演示)",
      fullName: "全名",
      email: "电子邮箱"
    },
    profile: {
      title: "账号设置",
      personalInfo: "个人信息",
      updateBtn: "更新资料",
      emailNote: "邮箱用于登录和接收通知。",
      creditsHeld: "当前持有",
      changeAvatar: "更换头像"
    },
    feedback: {
      btn: "意见反馈",
      title: "发送反馈",
      typeLabel: "反馈类型",
      messageLabel: "详细描述",
      placeholder: "告诉我们您的想法或报告Bug...",
      submitBtn: "提交反馈",
      types: {
        bug: "Bug 报告",
        feature: "功能建议",
        other: "其他"
      }
    }
  },
  // Placeholders for other languages
  ja: {
     nav: { home: "ホーム", create: "作成", studio: "スタジオ", aiStudio: "AIスタジオ", handDrawn: "手書き依頼", pricing: "料金プラン", dashboard: "マイページ", profile: "プロフィール", login: "ログイン", logout: "ログアウト" },
     auth: { signInTitle: "ログイン", continueGoogle: "Googleで続ける", continueApple: "Appleで続ける", continueGuest: "ゲストとして続ける" },
     generate: { title: "AIスタジオ", subtitle: "写真をアップロードして、魔法を体験してください。", sourceImage: "元画像", style: "スタイル", resolution: "解像度", ratio: "比率/用途", customPrompt: "詳細を追加", optional: "任意", promptPlaceholder: "例: ヴィンテージ風に、帽子を追加して...", ratios: { square: "正方形 (1:1)", portrait: "スマホ壁紙 (9:16)", landscape: "PC壁紙 (16:9)", tablet: "タブレット (3:4)" }, available: "保有クレジット", cost: "コスト", btnGenerate: "スケッチを作成", btnProcessing: "描画中...", download: "画像を保存", startOver: "やり直す", clickUpload: "クリックまたはドラッグしてアップロード", cropTitle: "写真を調整", cropDrag: "ドラッグして移動", cropConfirm: "トリミング完了", cropCancel: "キャンセル" },
     feedback: { btn: "フィードバック", title: "フィードバックを送信", typeLabel: "タイプ", messageLabel: "メッセージ", placeholder: "ご意見をお聞かせください...", submitBtn: "送信", types: { bug: "バグ報告", feature: "機能リクエスト", other: "その他" } },
     profile: { title: "プロフィール", personalInfo: "個人情報", updateBtn: "更新する", emailNote: "メールはログインと通知に使用されます。", creditsHeld: "保有クレジット", changeAvatar: "アバター変更" }
  },
  es: {
      auth: { signInTitle: "Iniciar Sesión", continueGoogle: "Continuar con Google", continueApple: "Continuar con Apple", continueGuest: "Continuar como Invitado" },
      generate: { title: "Estudio IA", subtitle: "Sube una foto y observa la magia.", sourceImage: "Imagen de Origen", style: "Estilo Artístico", resolution: "Resolución", ratio: "Proporción", customPrompt: "Detalles Adicionales", optional: "Opcional", promptPlaceholder: "Ej: Haz que parezca un póster antiguo...", ratios: { square: "Cuadrado (1:1)", portrait: "Fondo Móvil (9:16)", landscape: "Fondo Escritorio (16:9)", tablet: "Tablet (3:4)" }, available: "Créditos Disponibles", cost: "Costo", btnGenerate: "Generar Boceto", btnProcessing: "Dibujando...", download: "Descargar Imagen", startOver: "Empezar de Nuevo", clickUpload: "Clic o arrastrar para subir foto", cropTitle: "Ajustar Foto", cropDrag: "Arrastrar para mover", cropConfirm: "Confirmar Recorte", cropCancel: "Cancelar" },
      feedback: { btn: "Comentarios", title: "Enviar Comentarios", typeLabel: "Tipo", messageLabel: "Mensaje", placeholder: "Cuéntanos qué piensas...", submitBtn: "Enviar", types: { bug: "Error", feature: "Sugerencia", other: "Otro" } },
      profile: { title: "Mi Perfil", personalInfo: "Información Personal", updateBtn: "Actualizar Perfil", emailNote: "El correo se usa para iniciar sesión y notificaciones.", creditsHeld: "Créditos Disponibles", changeAvatar: "Cambiar Avatar" }
  },
  pt: {
      auth: { signInTitle: "Entrar", continueGoogle: "Continuar com Google", continueApple: "Continuar com Apple", continueGuest: "Continuar como Visitante" },
      generate: { title: "Estúdio IA", subtitle: "Envie uma foto e veja a mágica acontecer.", sourceImage: "Imagem Original", style: "Estilo Artístico", resolution: "Resolução", ratio: "Proporção", customPrompt: "Detalhes Adicionais", optional: "Opcional", promptPlaceholder: "Ex: Adicione um chapéu de festa...", ratios: { square: "Quadrado (1:1)", portrait: "Papel de Parede Celular (9:16)", landscape: "Papel de Parede PC (16:9)", tablet: "Tablet (3:4)" }, available: "Créditos Disponíveis", cost: "Custo", btnGenerate: "Gerar Esboço", btnProcessing: "Desenhando...", download: "Baixar Imagem", startOver: "Recomeçar", clickUpload: "Clique ou arraste para enviar foto", cropTitle: "Ajustar Foto", cropDrag: "Arraste para mover", cropConfirm: "Confirmar Recorte", cropCancel: "Cancelar" },
      feedback: { btn: "Feedback", title: "Enviar Feedback", typeLabel: "Tipo", messageLabel: "Mensagem", placeholder: "Conte-nos o que você acha...", submitBtn: "Enviar", types: { bug: "Erro", feature: "Sugestão", other: "Outro" } },
      profile: { title: "Meu Perfil", personalInfo: "Informações Pessoais", updateBtn: "Atualizar Perfil", emailNote: "O e-mail é usado para login e notificações.", creditsHeld: "Créditos Disponíveis", changeAvatar: "Alterar Avatar" }
  },
  he: {
      auth: { signInTitle: "התחברות", continueGoogle: "המשך עם Google", continueApple: "המשך עם Apple", continueGuest: "המשך כאורח" },
      generate: { title: "סטודיו AI", subtitle: "העלה תמונה וצפה בקסם קורה.", sourceImage: "תמונת מקור", style: "סגנון אמנותי", resolution: "רזולוציה", ratio: "יחס תמונה", customPrompt: "פרטים נוספים", optional: "אופציונלי", promptPlaceholder: "לדוגמה: הוסף כובע יום הולדת...", ratios: { square: "ריבוע (1:1)", portrait: "טפט לנייד (9:16)", landscape: "טפט לשולחן עבודה (16:9)", tablet: "טאבלט (3:4)" }, available: "קרדיטים זמינים", cost: "עלות", btnGenerate: "צור סקיצה", btnProcessing: "מצייר...", download: "הורד תמונה", startOver: "התחל מחדש", clickUpload: "לחץ או גרור להעלאת תמונה", cropTitle: "חתוך תמונה", cropDrag: "גרור כדי להזיז", cropConfirm: "אשר חיתוך", cropCancel: "ביטול" },
      feedback: { btn: "משוב", title: "שלח משוב", typeLabel: "סוג", messageLabel: "הודעה", placeholder: "ספר לנו מה דעתך...", submitBtn: "שלח", types: { bug: "דיווח באג", feature: "בקשת פיצ'ר", other: "אחר" } },
      profile: { title: "הפרופיל שלי", personalInfo: "מידע אישי", updateBtn: "עדכן פרופיל", emailNote: "האימייל משמש לכניסה והתראות.", creditsHeld: "קרדיטים זמינים", changeAvatar: "שנה תמונה" }
  }
};
