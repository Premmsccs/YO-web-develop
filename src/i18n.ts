import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      appTitle: "Virtual AI",
      appSubtitle: "Freight Intelligence",
      statusLive: "Live",
      clearBtn: "Clear",
      emptyTitle: "Navigate your freight data",
      emptySub: "Revenue · Profit · Volume · Trade Lanes · Customers",
      prompt1: "Top 10 customers by revenue",
      prompt2: "Revenue by country this year",
      prompt3: "Profit by transport mode",
      prompt4: "Monthly revenue trend",
      prompt5: "Unprofitable customers",
      genPrompt1: "Explain supply chain management",
      genPrompt2: "Write a professional email template",
      genPrompt3: "How to reduce logistics costs?",
      genPrompt4: "What is a freight forwarding agent?",
      placeholder: "Navigate your freight data…",
      disclaimer: "Virtual AI charts the course — verify critical decisions with your team",
      viewTable: "View table",
      hideTable: "Hide table",
      rows: "rows",
      errorConnect: "Unable to connect. Make sure your server is running on port {{port}}.",
      noResponse: "No response received.",
      rateLimitExceeded: "Rate Limit Exceeded",
      pleaseWaitSeconds: "Please wait {{count}} seconds before trying again.",
      retryNow: "Retry Now"
    }
  },
  es: {
    translation: {
      appTitle: "Virtual AI",
      appSubtitle: "Inteligencia de Carga",
      statusLive: "En vivo",
      clearBtn: "Limpiar",
      emptyTitle: "Navega tus datos de flete",
      emptySub: "Ingresos · Ganancias · Volumen · Rutas Comerciales · Clientes",
      prompt1: "Top 10 clientes por ingresos",
      prompt2: "Ingresos por país este año",
      prompt3: "Ganancias por modo de transporte",
      prompt4: "Tendencia de ingresos mensual",
      prompt5: "Clientes no rentables",
      placeholder: "Navega tus datos de flete…",
      disclaimer: "Virtual AI marca el rumbo — verifica decisiones críticas con tu equipo",
      viewTable: "Ver tabla",
      hideTable: "Ocultar tabla",
      rows: "filas",
      errorConnect: "No se puede conectar. Asegúrate de que el servidor se esté ejecutando en el puerto {{port}}.",
      noResponse: "No se recibió respuesta.",
      rateLimitExceeded: "Límite Excedido",
      pleaseWaitSeconds: "Por favor espera {{count}} segundos antes de intentar nuevamente.",
      retryNow: "Reintentar Ahora"
    }
  },
  fr: {
    translation: {
      appTitle: "Virtual AI",
      appSubtitle: "Intelligence du Fret",
      statusLive: "En direct",
      clearBtn: "Effacer",
      emptyTitle: "Naviguez vos données de fret",
      emptySub: "Revenus · Bénéfices · Volume · Itinéraires Commerciaux · Clients",
      prompt1: "Top 10 clients par revenus",
      prompt2: "Revenus par pays cette année",
      prompt3: "Bénéfices par mode de transport",
      prompt4: "Tendance mensuelle des revenus",
      prompt5: "Clients non rentables",
      placeholder: "Naviguez vos données de fret…",
      disclaimer: "Virtual AI trace la voie — vérifiez les décisions avec votre équipe",
      viewTable: "Voir le tableau",
      hideTable: "Masquer le tableau",
      rows: "lignes",
      errorConnect: "Impossible de se connecter. Assurez-vous que le serveur fonctionne sur le port {{port}}.",
      noResponse: "Aucune réponse reçue.",
      rateLimitExceeded: "Limite de Requêtes Dépassée",
      pleaseWaitSeconds: "Veuillez patienter {{count}} secondes avant de réessayer.",
      retryNow: "Réessayer"
    }
  },
  de: {
    translation: {
      appTitle: "Virtual AI",
      appSubtitle: "Frachtintelligenz",
      statusLive: "Live",
      clearBtn: "Löschen",
      emptyTitle: "Navigieren Sie Ihre Frachtdaten",
      emptySub: "Umsatz · Gewinn · Volumen · Handelsrouten · Kunden",
      prompt1: "Top 10 Kunden nach Umsatz",
      prompt2: "Umsatz nach Land in diesem Jahr",
      prompt3: "Gewinn nach Transportart",
      prompt4: "Monatlicher Umsatztrend",
      prompt5: "Unrentable Kunden",
      placeholder: "Navigieren Sie Ihre Frachtdaten…",
      disclaimer: "Virtual AI weist den Weg — überprüfen Sie Entscheidungen mit Ihrem Team",
      viewTable: "Tabelle anzeigen",
      hideTable: "Tabelle verbergen",
      rows: "Zeilen",
      errorConnect: "Verbindung fehlgeschlagen. Stellen Sie sicher, dass der Server auf Port {{port}} läuft.",
      noResponse: "Keine Antwort erhalten.",
      rateLimitExceeded: "Ratenlimit Überschritten",
      pleaseWaitSeconds: "Bitte warten Sie {{count}} Sekunden bevor Sie es erneut versuchen.",
      retryNow: "Jetzt versuchen"
    }
  },
  zh: {
    translation: {
      appTitle: "虚拟 AI",
      appSubtitle: "货运智能",
      statusLive: "实时",
      clearBtn: "清除",
      emptyTitle: "浏览您的货运数据",
      emptySub: "收入 · 利润 · 货量 · 贸易路线 · 客户",
      prompt1: "按收入排名的前10名客户",
      prompt2: "今年各国的收入",
      prompt3: "各种运输方式的利润",
      prompt4: "每月收入趋势",
      prompt5: "无利可图的客户",
      placeholder: "浏览您的货运数据…",
      disclaimer: "虚拟 AI 为您指明方向 — 请与您的团队验证关键决策",
      viewTable: "查看表格",
      hideTable: "隐藏表格",
      rows: "行",
      errorConnect: "无法连接。请确保您的服务器在端口 {{port}} 上运行。",
      noResponse: "未收到回复。",
      rateLimitExceeded: "超出请求限制",
      pleaseWaitSeconds: "请等待 {{count}} 秒后再试。",
      retryNow: "立即重试"
    }
  },
  ja: {
    translation: {
      appTitle: "仮想 AI",
      appSubtitle: "貨物インテリジェンス",
      statusLive: "ライブ",
      clearBtn: "クリア",
      emptyTitle: "貨物データをナビゲート",
      emptySub: "収益 · 利益 · 取引量 · 貿易ルート · 顧客",
      prompt1: "収益トップ10顧客",
      prompt2: "今年の国別収益",
      prompt3: "輸送手段別利益",
      prompt4: "月間収益トレンド",
      prompt5: "不採算顧客",
      placeholder: "貨物データをナビゲート…",
      disclaimer: "仮想 AI が進路を示します — チームで決定を確認してください",
      viewTable: "表を表示",
      hideTable: "表を隠す",
      rows: "行",
      errorConnect: "接続できません。サーバーがポート {{port}} で実行されているか確認してください。",
      noResponse: "応答がありません。",
      rateLimitExceeded: "レート制限を超過しました",
      pleaseWaitSeconds: "あと {{count}} 秒お待ちください。",
      retryNow: "再試行"
    }
  },
  ar: {
    translation: {
      appTitle: "الذكاء الافتراضي",
      appSubtitle: "ذكاء الشحن",
      statusLive: "مباشر",
      clearBtn: "مسح",
      emptyTitle: "تصفح بيانات الشحن الخاصة بك",
      emptySub: "الإيرادات · الأرباح · الحجم · الطرق · العملاء",
      prompt1: "أفضل 10 عملاء حسب الإيرادات",
      prompt2: "الإيرادات حسب البلد هذا العام",
      prompt3: "الأرباح حسب وسيلة النقل",
      prompt4: "اتجاه الإيرادات الشهري",
      prompt5: "العملاء غير المربحين",
      placeholder: "تصفح بيانات الشحن الخاصة بك…",
      disclaimer: "الذكاء الاصطناعي يحدد المسار — تحقق من القرارات مع فريقك",
      viewTable: "عرض الجدول",
      hideTable: "إخفاء الجدول",
      rows: "صفوف",
      errorConnect: "غير قادر على الاتصال. تأكد من تشغيل الخادم على المنفذ {{port}}.",
      noResponse: "لم يتم استلام رد.",
      rateLimitExceeded: "تجاوز حد الطلبات",
      pleaseWaitSeconds: "يرجى الانتظار {{count}} ثانية قبل المحاولة مرة أخرى.",
      retryNow: "إعادة المحاولة"
    }
  },
  hi: {
    translation: {
      appTitle: "आभासी एआई",
      appSubtitle: "माल ढुलाई बुद्धिमत्ता",
      statusLive: "लाइव",
      clearBtn: "साफ़ करें",
      emptyTitle: "अपना माल ढुलाई डेटा नेविगेट करें",
      emptySub: "राजस्व · लाभ · मात्रा · व्यापार मार्ग · ग्राहक",
      prompt1: "राजस्व के आधार पर शीर्ष 10 ग्राहक",
      prompt2: "इस वर्ष देश के अनुसार राजस्व",
      prompt3: "परिवहन मोड के अनुसार लाभ",
      prompt4: "मासिक राजस्व प्रवृत्ति",
      prompt5: "अलाभकारी ग्राहक",
      placeholder: "अपना डेटा नेविगेट करें…",
      disclaimer: "आभासी एआई मार्ग प्रशस्त करता है — टीम के साथ निर्णय सत्यापित करें",
      viewTable: "तालिका देखें",
      hideTable: "तालिका छिपाएँ",
      rows: "पंक्तियाँ",
      errorConnect: "कनेक्ट करने में असमर्थ। सुनिश्चित करें कि सर्वर पोर्ट {{port}} पर है।",
      noResponse: "कोई उत्तर प्राप्त नहीं हुआ।",
      rateLimitExceeded: "दर सीमा पार हो गई",
      pleaseWaitSeconds: "कृपया प्रतीक्षा करें {{count}} सेकंड फिर से प्रयास करने से पहले।",
      retryNow: "अभी पुनः प्रयास करें"
    }
  },
  pt: {
    translation: {
      appTitle: "Virtual AI",
      appSubtitle: "Inteligência de Frete",
      statusLive: "Ao vivo",
      clearBtn: "Limpar",
      emptyTitle: "Navegue por seus dados de frete",
      emptySub: "Receita · Lucro · Volume · Rotas · Clientes",
      prompt1: "Top 10 clientes por receita",
      prompt2: "Receita por país este ano",
      prompt3: "Lucro por modo de transporte",
      prompt4: "Tendência de receita mensal",
      prompt5: "Clientes não lucrativos",
      placeholder: "Navegue por seus dados de frete…",
      disclaimer: "Virtual AI traça o caminho — verifique decisões com sua equipe",
      viewTable: "Ver tabela",
      hideTable: "Ocultar tabela",
      rows: "linhas",
      errorConnect: "Não é possível conectar. Certifique-se de que o servidor está rodando na porta {{port}}.",
      noResponse: "Nenhuma resposta recebida.",
      rateLimitExceeded: "Limite Excedido",
      pleaseWaitSeconds: "Por favor, aguarde {{count}} segundos antes de tentar novamente.",
      retryNow: "Tentar Novamente"
    }
  },
  ru: {
    translation: {
      appTitle: "Виртуальный ИИ",
      appSubtitle: "Аналитика грузов",
      statusLive: "В эфире",
      clearBtn: "Очистить",
      emptyTitle: "Анализируйте данные о грузах",
      emptySub: "Доход · Прибыль · Объем · Торговые пути · Клиенты",
      prompt1: "Топ 10 клиентов по доходу",
      prompt2: "Доход по странам в этом году",
      prompt3: "Прибыль по видам транспорта",
      prompt4: "Ежемесячный тренд доходов",
      prompt5: "Убыточные клиенты",
      placeholder: "Анализируйте данные о грузах…",
      disclaimer: "ИИ прокладывает курс — проверяйте важные решения с командой",
      viewTable: "Показать таблицу",
      hideTable: "Скрыть таблицу",
      rows: "строк",
      errorConnect: "Не удается подключиться. Убедитесь, что сервер работает на порту {{port}}.",
      noResponse: "Ответ не получен.",
      rateLimitExceeded: "Превышен лимит",
      pleaseWaitSeconds: "Пожалуйста, подождите {{count}} секунд перед повторной попыткой.",
      retryNow: "Повторить сейчас"
    }
  },
  ta: {
    translation: {
      appTitle: "மெய்நிகர் AI",
      appSubtitle: "சரக்கு நுண்ணறிவு",
      statusLive: "நேரலை",
      clearBtn: "அழி",
      emptyTitle: "உங்கள் சரக்கு தரவை வழிநடத்துங்கள்",
      emptySub: "வருவாய் · லாபம் · அளவு · வர்த்தக வழிகள் · வாடிக்கையாளர்கள்",
      prompt1: "வருவாய் அடிப்படையில் முதல் 10 வாடிக்கையாளர்கள்",
      prompt2: "இந்த ஆண்டு நாடு வாரியாக வருவாய்",
      prompt3: "போக்குவரத்து முறைப்படி லாபம்",
      prompt4: "மாதாந்திர வருவாய் போக்கு",
      prompt5: "லாபமற்ற வாடிக்கையாளர்கள்",
      placeholder: "உங்கள் தரவை வழிநடத்துங்கள்…",
      disclaimer: "மெய்நிகர் AI பாதையை வரைகிறது — உங்கள் குழுவுடன் முக்கிய முடிவுகளை சரிபார்க்கவும்",
      viewTable: "அட்டவணையைப் பார்க்கவும்",
      hideTable: "அட்டவணையை மறைக்கவும்",
      rows: "வரிசைகள்",
      errorConnect: "இணைக்க முடியவில்லை. உங்கள் சேவையகம் போர்ட் {{port}} இல் இயங்குகிறதா என்பதை உறுதிப்படுத்தவும்.",
      noResponse: "பதில் கிடைக்கவில்லை.",
      rateLimitExceeded: "வரம்பு மீறப்பட்டது",
      pleaseWaitSeconds: "மீண்டும் முயற்சிக்கும் முன் {{count}} வினாடிகள் காத்திருக்கவும்.",
      retryNow: "மீண்டும் முயற்சிக்கவும்"
    }
  },
  tanglish: {
    translation: {
      appTitle: "Virtual AI",
      appSubtitle: "Freight Intelligence",
      statusLive: "Live",
      clearBtn: "Clear",
      emptyTitle: "Unga freight data-va navigate pannunga",
      emptySub: "Revenue · Profit · Volume · Trade Lanes · Customers",
      prompt1: "Revenue padi top 10 customers",
      prompt2: "Indha varusham country padi revenue",
      prompt3: "Transport mode padi profit",
      prompt4: "Monthly revenue trend",
      prompt5: "Profit illatha customers",
      placeholder: "Unga freight data-va navigate pannunga…",
      disclaimer: "Virtual AI vazhi kaatum — unga team kooda critical decisions-a verify pannunga",
      viewTable: "Table-a paaru",
      hideTable: "Table-a hide pannu",
      rows: "rows",
      errorConnect: "Connect panna mudiyala. Unga server port {{port}}-la run aagutha nu check pannunga.",
      noResponse: "Endha response-um varala.",
      rateLimitExceeded: "Rate Limit Exceed aaiduchu",
      pleaseWaitSeconds: "Thirumba try panna {{count}} seconds wait pannunga.",
      retryNow: "Ippo thirumba try pannu"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
