export const cases = [
  {
    id: "the-red-letter",
    title: "Kırmızı Mektup Vakası",
    description: "Londra'nın en zengin iş adamlarından Bay Thompson, masasında kırmızı bir mektupla ölü bulundu. Mektubun üzerinde bir satranç taşı çizimi var. Ölüm nedeni: Zehirlenme.",
    difficulty: "Orta",
    clues: [
      {
        id: "letter",
        description: "Kırmızı mektup incelemesi",
        options: [
          {
            text: "Mektup kağıdını incele",
            result: "Kağıt özel yapım, sadece St. James Kulübü'nün kırtasiyesinde satılan türden. Üzerinde hafif bir lavanta kokusu var.",
            leads: ["chess-club", "perfume-shop"]
          },
          {
            text: "Satranç taşı çizimini incele",
            result: "Bu bir kraliçe taşı. Çizimin altında silik bir not var: 'Şah mat olmak nasıl bir his?'",
            leads: ["chess-club"]
          }
        ]
      },
      {
        id: "office",
        description: "Bay Thompson'ın ofisi",
        options: [
          {
            text: "Masayı incele",
            result: "Masada yarım kalmış bir fincan çay ve satranç tahtası var. Son oyunda kraliçe hamlesiyle mat olmuş.",
            leads: ["chess-club", "tea", "servant"]
          },
          {
            text: "Çay fincanını analiz et",
            result: "Çayın dibinde anormal bir tortu var. Laboratuvar sonucu: Zehirli bir madde tespit edildi.",
            leads: ["poison", "servant"]
          }
        ]
      }
    ],
    locations: [
      {
        id: "chess-club",
        name: "St. James Satranç Kulübü",
        description: "Londra'nın seçkin satranç kulübü. Bay Thompson'ın sık sık geldiği yer.",
        options: [
          {
            text: "Kulüp kayıtlarını incele",
            result: "Son turnuvada Bay Thompson, Bayan Victoria'ya karşı skandal bir yenilgi almış. Victoria'nın şampiyonluğu elinden alınmış.",
            leads: ["victoria", "motive"]
          },
          {
            text: "Garsonla konuş",
            result: "Cinayet günü birkaç kişi Bay Thompson'la görüştü: Bayan Victoria, Bay Harrison ve uşağı James.",
            leads: ["victoria", "harrison", "servant"]
          }
        ]
      },
      {
        id: "perfume-shop",
        name: "Lavanta ve Zambak Parfümeri",
        description: "Londra'nın en eski parfümerisi.",
        options: [
          {
            text: "Dükkan sahibiyle konuş",
            result: "Son zamanlarda iki müşterim zehirli bitkilerle ilgilendi: Bayan Victoria ve Bay Harrison.",
            leads: ["victoria", "harrison", "poison"]
          }
        ]
      }
    ],
    suspects: [
      {
        id: "victoria",
        name: "Bayan Victoria",
        description: "Eski satranç şampiyonu. Bay Thompson'ın haksız şekilde şampiyonluğunu elinden aldığı iddia ediliyor.",
        options: [
          {
            text: "Satranç turnuvası hakkında sorgula",
            result: "Thompson'ın sahte delillerle şampiyonluğumu elimden alması hayatımı mahvetti. Ama ben masum bir kadınım.",
            leads: ["motive"]
          },
          {
            text: "Çay alışkanlığı hakkında konuş",
            result: "Evet, özel lavanta çayımı her zaman yanımda taşırım. Thompson'la da paylaştım, çok beğenmişti...",
            leads: ["final-deduction"]
          }
        ]
      },
      {
        id: "harrison",
        name: "Bay Harrison",
        description: "Thompson'ın iş ortağı. Son zamanlarda şirket hisselerini kaybetmiş.",
        options: [
          {
            text: "İş ortaklığı hakkında sorgula",
            result: "Thompson beni dolandırdı, tüm hisselerimi elimden aldı. Ama ben bir centilmenim, asla cinayet işlemem.",
            leads: ["motive"]
          },
          {
            text: "Cinayet günü neredeydiniz?",
            result: "Kulüpteydim, evet. Ama sadece Thompson'la iş görüşmesi yaptım. Çay içmedim bile.",
            leads: []
          }
        ]
      },
      {
        id: "servant",
        name: "James the Butler",
        description: "Thompson'ın sadık uşağı. Efendisinin tüm sırlarını biliyor.",
        options: [
          {
            text: "Efendiniz hakkında konuşun",
            result: "Bay Thompson zor bir adamdı. Birçok düşmanı vardı. Ama ben ona sadıktım.",
            leads: ["motive"]
          },
          {
            text: "Çay servisi hakkında sorgula",
            result: "O gün çayı ben servis ettim. Bayan Victoria kendi özel çayını getirmişti.",
            leads: ["tea"]
          }
        ]
      }
    ],
    solution: {
      killer: "victoria",
      motive: "Bay Thompson, sahte delillerle Bayan Victoria'nın şampiyonluğunu elinden almıştı. Victoria, özel lavanta çayına zehir karıştırarak intikamını aldı.",
      evidence: [
        "Özel lavanta çayı (zehirin taşıyıcısı)",
        "Parfümericiden alınan zehirli bitki bilgisi",
        "Son turnuvadaki skandal",
        "Kraliçe taşı ile bırakılan intikam mesajı"
      ]
    }
  }
];