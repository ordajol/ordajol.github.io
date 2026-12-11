/* ============================================================
   STILLINGAR  –  hér getur þú breytt dagatalinu.
   Breyttu bara því sem er hægra megin við tvípunktinn (:)
   og passaðu að kommurnar (,) haldi sér.
   ============================================================ */
const STILLINGAR = {

  // Nafnið stóra á forsíðunni
  nafnSíðu: "Orðajól",

  // Titill dagatalsins
  titill: "Ljóðadagatal",

  // Tilvitnunin á forsíðunni og hver á hana
  tilvitnun: "Myrkrið kennir manni að meta ljósið. Fallið kennir manni að rísa. Að hafa fallið er að hafa risið.",
tilvitnunHöfundur: "Ívar Örn Ketilsson",

  // false = allir gluggar opnast strax (gott í kynningu)
  // true  = gluggi opnast bara á sínum degi í desember eða síðar
  læsaEftirDegi: false,

  // Árið sem dagatalið gildir (skiptir bara máli ef læst er eftir degi)
  ár: 2026,

  // Snjókoma yfir síðunni: true eða false
  snjókoma: true,

  // true = sýna alla glugga með ramma, gott þegar þú ert að færa þá til
  sýnaRamma: false,

  // Ljósmynd í stað teikningarinnar, t.d. "myndir/dagatal.jpg" (tómt = engin)
  ljósmynd: "",
  teikning: "myndir/dagatal.svg",

  // GLUGGAR – allar tölur eru prósentur af myndinni.
  //   vinstri = fjarlægð frá vinstri brún,  toppur = fjarlægð frá efri brún
  gluggar: [
    { dagur:  1, vinstri: 51,   toppur: 88,   breidd: 13, hæð: 10   },
    { dagur:  2, vinstri: 32.5, toppur: 49.5, breidd: 13, hæð: 10   },
    { dagur:  3, vinstri: 36,   toppur: 15,   breidd: 13, hæð: 10   },
    { dagur:  4, vinstri: 87,   toppur: 57.5, breidd: 11, hæð: 9    },
    { dagur:  5, vinstri: 20.5, toppur: 31,   breidd: 13, hæð: 9.5  },
    { dagur:  6, vinstri: 85,   toppur: 46,   breidd: 12, hæð: 9    },
    { dagur:  7, vinstri: 3.5,  toppur: 3,    breidd: 13, hæð: 9.5  },
    { dagur:  8, vinstri: 13.5, toppur: 78,   breidd: 13, hæð: 10.5 },
    { dagur:  9, vinstri: 84.5, toppur: 85,   breidd: 13, hæð: 10.5 },
    { dagur: 10, vinstri: 37.5, toppur: 60.5, breidd: 12, hæð: 9    },
    { dagur: 11, vinstri: 2.5,  toppur: 41.5, breidd: 12, hæð: 9    },
    { dagur: 12, vinstri: 49,   toppur: 2.5,  breidd: 13, hæð: 9    },
    { dagur: 13, vinstri: 5,    toppur: 57,   breidd: 14, hæð: 10   },
    { dagur: 14, vinstri: 54,   toppur: 20,   breidd: 12, hæð: 9    },
    { dagur: 15, vinstri: 14,   toppur: 16,   breidd: 14, hæð: 10.5 },
    { dagur: 16, vinstri: 34,   toppur: 83.5, breidd: 12, hæð: 9    },
    { dagur: 17, vinstri: 22,   toppur: 68,   breidd: 14, hæð: 9.5  },
    { dagur: 18, vinstri: 62,   toppur: 46,   breidd: 12, hæð: 9    },
    { dagur: 19, vinstri: 27,   toppur: 4,    breidd: 12, hæð: 9    },
    { dagur: 20, vinstri: 82,   toppur: 31,   breidd: 13, hæð: 9.5  },
    { dagur: 21, vinstri: 85,   toppur: 4.5,  breidd: 12, hæð: 9    },
    { dagur: 22, vinstri: 70,   toppur: 9,    breidd: 14, hæð: 10.5 },
    { dagur: 23, vinstri: 46,   toppur: 36,   breidd: 13, hæð: 10.5 },
    { dagur: 24, vinstri: 64,   toppur: 60,   breidd: 22, hæð: 18   }
  ]
};
