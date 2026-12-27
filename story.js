// Muat sebagai skrip biasa. Tanda · memisahkan suku kata untuk penyorotan.
window.STORY = {
  "judul": "Bantu Kiko Pulang",
  "awal": "pembuka",
  "seruan": {
    "belum": "Coba lagi, yuk!",
    "belumKalimat": "Hampir bisa! Coba lagi, yuk!",
    "tuntun": "Semangat! Baca yang ini!",
    "benar": "Luar biasa! Kamu bisa!",
    "tamat": "Kamu bisa baca!"
  },
  "adegan": {
    "pembuka": {
      "judul": "Bantu Kiko Pulang",
      "video": "assets/video/01-pembuka.mp4",
      "ulang": true,
      "visual": "Kiko berjalan mengitari satu pohon sambil menangis. Ia melintas di depan batang, menghilang sejenak di belakangnya, lalu muncul kembali. Gerakan berulang mulus dengan latar diam.",
      "kalimat": [],
      "narator": "",
      "pilihan": {
        "PLAY": "01-di-bawah-pohon"
      },
      "tantangan": null
    },
    "01-di-bawah-pohon": {
      "judul": "Di bawah pohon",
      "video": "assets/video/01-pembuka.mp4",
      "ulang": false,
      "visual": "Tampilkan bingkai awal klip pembuka saat Kiko terlihat jelas sedang menangis di bawah pohon. Kiko tetap bergerak pelan selama anak membaca.",
      "kalimat": [
        {
          "teks": "Ini Kiko.",
          "sukuKata": "I·ni Ki·ko."
        },
        {
          "teks": "Kiko menangis di bawah pohon.",
          "sukuKata": "Ki·ko me·na·ngis di ba·wah po·hon."
        },
        {
          "teks": "Tadi, Ibu ada di sini.",
          "sukuKata": "Ta·di, I·bu a·da di si·ni."
        },
        {
          "teks": "Di kiri tidak ada.",
          "sukuKata": "Di ki·ri ti·dak a·da."
        },
        {
          "teks": "Di kanan juga tidak ada.",
          "sukuKata": "Di ka·nan ju·ga ti·dak a·da."
        },
        {
          "teks": "“Ibu hilang!”",
          "sukuKata": "“I·bu hi·lang!”"
        },
        {
          "teks": "Kiko cari Ibu.",
          "sukuKata": "Ki·ko ca·ri I·bu."
        },
        {
          "teks": "“Aku mau pulang.”",
          "sukuKata": "“A·ku ma·u pu·lang.”"
        },
        {
          "teks": "“Kamu mau bantu aku?”",
          "sukuKata": "“Ka·mu ma·u ban·tu a·ku?”"
        }
      ],
      "narator": "Ini Kiko. Kiko menangis di bawah pohon. Tadi, Ibu ada di sini. Di kiri tidak ada. Di kanan juga tidak ada. “Ibu hilang!” Kiko cari Ibu. “Aku mau pulang.” “Kamu mau bantu aku?”",
      "pujian": "Terima kasih sudah datang!",
      "cobaLagi": "Ayo bantu Kiko lagi.",
      "pilihan": {
        "MAU!": "02-hilang"
      },
      "tantangan": null,
      "bingkaiDiam": 0
    },
    "02-hilang": {
      "judul": "Jejak atau suara?",
      "video": "assets/video/02-hilang.mp4",
      "ulang": false,
      "visual": "Kiko sendirian di hutan. Jejak besar mengarah ke kiri. Telinganya menoleh ke kanan saat terdengar suara kucing.",
      "kalimat": [
        {
          "teks": "Kiko ada di hutan.",
          "sukuKata": "Ki·ko a·da di hu·tan."
        },
        {
          "teks": "“Ibu, Ibu di mana?”",
          "sukuKata": "“I·bu, I·bu di ma·na?”"
        },
        {
          "teks": "Ada jejak besar.",
          "sukuKata": "A·da je·jak be·sar."
        },
        {
          "teks": "“Apa itu jejak Ibu?”",
          "sukuKata": "“A·pa i·tu je·jak I·bu?”"
        },
        {
          "teks": "Ada suara di semak.",
          "sukuKata": "A·da su·a·ra di se·mak."
        },
        {
          "teks": "“Meong, meong!”",
          "sukuKata": "“Me·ong, me·ong!”"
        },
        {
          "teks": "“Apa itu suara Ibu?”",
          "sukuKata": "“A·pa i·tu su·a·ra I·bu?”"
        }
      ],
      "narator": "Kiko ada di hutan. “Ibu, Ibu di mana?” Ada jejak besar. “Apa itu jejak Ibu?” Ada suara di semak. “Meong, meong!” “Apa itu suara Ibu?”",
      "pilihan": {
        "Ikut jejak": "03a-bebek",
        "Ikut suara": "03b-bubu"
      },
      "tantangan": {
        "tingkat": 1,
        "jenis": "susun",
        "setelah": "pilihan",
        "perintah": {
          "teks": "Ayo susun nama Kiko!",
          "sukuKata": "A·yo su·sun na·ma Ki·ko!"
        },
        "opsi": [
          "Ki",
          "ko",
          "bu"
        ],
        "jawaban": [
          "Ki",
          "ko"
        ],
        "bacaan": "Ki·ko",
        "petunjuk": [
          {
            "teks": "Cari Ki, awal nama Kiko.",
            "sukuKata": "Ca·ri Ki, a·wal na·ma Ki·ko."
          },
          {
            "teks": "Lalu, cari ko.",
            "sukuKata": "La·lu, ca·ri ko."
          }
        ],
        "baca": {
          "teks": "Baca bersama: Kiko!",
          "sukuKata": "Ba·ca ber·sa·ma: Ki·ko!"
        },
        "pujian": {
          "teks": "Kiko jadi agak semangat.",
          "sukuKata": "Ki·ko ja·di a·gak se·ma·ngat."
        }
      }
    },
    "03a-bebek": {
      "judul": "Sepatu siapa?",
      "video": "assets/video/03a-bebek.mp4",
      "ulang": false,
      "visual": "Jejak itu berakhir di kaki Bebek. Setiap kali Bebek mengangkat kaki, sepatu botnya hampir lepas. Bebek menunjuk ke sungai.",
      "kalimat": [
        {
          "teks": "Kiko ikut jejak itu.",
          "sukuKata": "Ki·ko i·kut je·jak i·tu."
        },
        {
          "teks": "Tapi, kok ada sepatu?",
          "sukuKata": "Ta·pi, kok a·da se·pa·tu?"
        },
        {
          "teks": "Oh, itu jejak Bebek!",
          "sukuKata": "Oh, i·tu je·jak Be·bek!"
        },
        {
          "teks": "Bebek pakai sepatu bot.",
          "sukuKata": "Be·bek pa·kai se·pa·tu bot."
        },
        {
          "teks": "Bot itu besar sekali.",
          "sukuKata": "Bot i·tu be·sar se·ka·li."
        },
        {
          "teks": "Satu bot hampir lepas!",
          "sukuKata": "Sa·tu bot ham·pir le·pas!"
        },
        {
          "teks": "“Bebek, kamu lihat Ibu?”",
          "sukuKata": "“Be·bek, ka·mu li·hat I·bu?”"
        },
        {
          "teks": "“Ke sana, Kiko!”",
          "sukuKata": "“Ke sa·na, Ki·ko!”"
        }
      ],
      "narator": "Kiko ikut jejak itu. Tapi, kok ada sepatu? Oh, itu jejak Bebek! Bebek pakai sepatu bot. Bot itu besar sekali. Satu bot hampir lepas! “Bebek, kamu lihat Ibu?” “Ke sana, Kiko!”",
      "berikutnya": "04-sungai",
      "tantangan": {
        "tingkat": 2,
        "jenis": "pilih",
        "setelah": 5,
        "perintah": {
          "teks": "Ayo pasang! Cari kata kaki.",
          "sukuKata": "A·yo pa·sang! Ca·ri ka·ta ka·ki."
        },
        "opsi": [
          "kaki",
          "kuku",
          "kaku"
        ],
        "jawaban": [
          "kaki"
        ],
        "bacaan": "ka·ki",
        "petunjuk": [
          {
            "teks": "Baca ka, lalu ki.",
            "sukuKata": "Ba·ca ka, la·lu ki."
          }
        ],
        "baca": {
          "teks": "Baca bersama: kaki!",
          "sukuKata": "Ba·ca ber·sa·ma: ka·ki!"
        },
        "pujian": {
          "teks": "Bot Bebek pas lagi!",
          "sukuKata": "Bot Be·bek pas la·gi!"
        }
      }
    },
    "03b-bubu": {
      "judul": "Siapa yang mengeong?",
      "video": "assets/video/03b-bubu.mp4",
      "ulang": false,
      "visual": "Kiko mengintip ke balik daun. Bubu membuka paruh dan menirukan suara kucing lagi. Sayapnya menunjuk ke sungai.",
      "kalimat": [
        {
          "teks": "Kiko ada di balik daun.",
          "sukuKata": "Ki·ko a·da di ba·lik da·un."
        },
        {
          "teks": "“Ibu, aku di sini!”",
          "sukuKata": "“I·bu, a·ku di si·ni!”"
        },
        {
          "teks": "“Meong, meong!”",
          "sukuKata": "“Me·ong, me·ong!”"
        },
        {
          "teks": "Eh, itu Bubu si Burung!",
          "sukuKata": "Eh, i·tu Bu·bu si Bu·rung!"
        },
        {
          "teks": "Bubu bisa tiru suara itu.",
          "sukuKata": "Bu·bu bi·sa ti·ru su·a·ra i·tu."
        },
        {
          "teks": "“Bubu, kamu lihat Ibu?”",
          "sukuKata": "“Bu·bu, ka·mu li·hat I·bu?”"
        },
        {
          "teks": "Bubu tunjuk ke sana.",
          "sukuKata": "Bu·bu tun·juk ke sa·na."
        },
        {
          "teks": "“Ke sungai, Kiko!”",
          "sukuKata": "“Ke su·ngai, Ki·ko!”"
        }
      ],
      "narator": "Kiko ada di balik daun. “Ibu, aku di sini!” “Meong, meong!” Eh, itu Bubu si Burung! Bubu bisa tiru suara itu. “Bubu, kamu lihat Ibu?” Bubu tunjuk ke sana. “Ke sungai, Kiko!”",
      "berikutnya": "04-sungai",
      "tantangan": {
        "tingkat": 2,
        "jenis": "pilih",
        "setelah": 4,
        "perintah": {
          "teks": "Ayo panggil nama Bubu!",
          "sukuKata": "A·yo pang·gil na·ma Bu·bu!"
        },
        "opsi": [
          "Bubu",
          "Bibi",
          "Budi"
        ],
        "jawaban": [
          "Bubu"
        ],
        "bacaan": "Bu·bu",
        "petunjuk": [
          {
            "teks": "Baca Bu, lalu bu.",
            "sukuKata": "Ba·ca Bu, la·lu bu."
          }
        ],
        "baca": {
          "teks": "Baca bersama: Bubu!",
          "sukuKata": "Ba·ca ber·sa·ma: Bu·bu!"
        },
        "pujian": {
          "teks": "Bubu lihat Kiko.",
          "sukuKata": "Bu·bu li·hat Ki·ko."
        }
      }
    },
    "04-sungai": {
      "judul": "Di tepi sungai",
      "video": "assets/video/04-sungai.mp4",
      "ulang": false,
      "visual": "Kiko memandang pepohonan di seberang sungai. Kura-kura mendekat. Sebuah batu bundar muncul di air.",
      "kalimat": [
        {
          "teks": "Kiko tiba di tepi sungai.",
          "sukuKata": "Ki·ko ti·ba di te·pi su·ngai."
        },
        {
          "teks": "Di seberang ada bukit.",
          "sukuKata": "Di se·be·rang a·da bu·kit."
        },
        {
          "teks": "“Aku harus ke sana!”",
          "sukuKata": "“A·ku ha·rus ke sa·na!”"
        },
        {
          "teks": "“Mungkin Ibu di rumah.”",
          "sukuKata": "“Mung·kin I·bu di ru·mah.”"
        },
        {
          "teks": "Ada kura-kura datang.",
          "sukuKata": "A·da ku·ra-ku·ra da·tang."
        },
        {
          "teks": "Ada juga batu bundar.",
          "sukuKata": "A·da ju·ga ba·tu bun·dar."
        },
        {
          "teks": "“Aku lewat mana, ya?”",
          "sukuKata": "“A·ku le·wat ma·na, ya?”"
        }
      ],
      "narator": "Kiko tiba di tepi sungai. Di seberang ada bukit. “Aku harus ke sana!” “Mungkin Ibu di rumah.” Ada kura-kura datang. Ada juga batu bundar. “Aku lewat mana, ya?”",
      "pilihan": {
        "Naik kura-kura": "05a-kurakura",
        "Lompat di batu": "05b-kudanil"
      },
      "tantangan": {
        "tingkat": 3,
        "jenis": "susun",
        "setelah": 2,
        "perintah": {
          "teks": "Ayo susun kata rumah!",
          "sukuKata": "A·yo su·sun ka·ta ru·mah!"
        },
        "opsi": [
          "ru",
          "mah",
          "mat"
        ],
        "jawaban": [
          "ru",
          "mah"
        ],
        "bacaan": "ru·mah",
        "petunjuk": [
          {
            "teks": "Cari ru, awal kata rumah.",
            "sukuKata": "Ca·ri ru, a·wal ka·ta ru·mah."
          },
          {
            "teks": "Lalu, cari mah.",
            "sukuKata": "La·lu, ca·ri mah."
          }
        ],
        "baca": {
          "teks": "Baca bersama: rumah!",
          "sukuKata": "Ba·ca ber·sa·ma: ru·mah!"
        },
        "pujian": {
          "teks": "Kiko tahu arah rumah.",
          "sukuKata": "Ki·ko ta·hu a·rah ru·mah."
        }
      }
    },
    "05a-kurakura": {
      "judul": "Gelembung dengkur",
      "video": "assets/video/05a-kurakura.mp4",
      "ulang": false,
      "visual": "Kiko naik ke punggung Kura-kura. Sesaat sebelum tiba, Kura-kura tertidur. Tiap dengkuran membentuk gelembung yang mendorong mereka hingga ke tepi sungai di seberang.",
      "kalimat": [
        {
          "teks": "Kiko naik Kura-kura.",
          "sukuKata": "Ki·ko na·ik Ku·ra-ku·ra."
        },
        {
          "teks": "Mereka hampir sampai.",
          "sukuKata": "Me·re·ka ham·pir sam·pai."
        },
        {
          "teks": "Lho, Kura-kura tidur!",
          "sukuKata": "Lho, Ku·ra-ku·ra ti·dur!"
        },
        {
          "teks": "“Kok malah tidur?”",
          "sukuKata": "“Kok ma·lah ti·dur?”"
        },
        {
          "teks": "Ada gelembung besar!",
          "sukuKata": "A·da ge·lem·bung be·sar!"
        },
        {
          "teks": "Kura-kura maju lagi.",
          "sukuKata": "Ku·ra-ku·ra ma·ju la·gi."
        },
        {
          "teks": "Mereka tiba di tepi.",
          "sukuKata": "Me·re·ka ti·ba di te·pi."
        },
        {
          "teks": "“Ibu, aku datang!”",
          "sukuKata": "“I·bu, a·ku da·tang!”"
        }
      ],
      "narator": "Kiko naik Kura-kura. Mereka hampir sampai. Lho, Kura-kura tidur! “Kok malah tidur?” Ada gelembung besar! Kura-kura maju lagi. Mereka tiba di tepi. “Ibu, aku datang!”",
      "berikutnya": "06-desa",
      "tantangan": {
        "tingkat": 4,
        "jenis": "kalimat",
        "setelah": 4,
        "perintah": {
          "teks": "Kura-kura lagi apa?",
          "sukuKata": "Ku·ra-ku·ra la·gi a·pa?"
        },
        "opsi": [
          "Kura-kura tidur.",
          "Kiko tidur.",
          "Kura-kura makan."
        ],
        "jawaban": [
          "Kura-kura tidur."
        ],
        "bacaan": "Ku·ra-ku·ra ti·dur.",
        "petunjuk": [
          {
            "teks": "Lho, Kura-kura tidur!",
            "sukuKata": "Lho, Ku·ra-ku·ra ti·dur!"
          }
        ],
        "baca": {
          "teks": "Baca bersama: Kura-kura tidur.",
          "sukuKata": "Ba·ca ber·sa·ma: Ku·ra-ku·ra ti·dur."
        }
      }
    },
    "05b-kudanil": {
      "judul": "Batu itu bersin!",
      "video": "assets/video/05b-kudanil.mp4",
      "ulang": false,
      "visual": "Kiko melompat ke batu. Sepasang mata terbuka. Kuda Nil bersin dan melontarkan Kiko hingga mendarat empuk di rumput seberang.",
      "kalimat": [
        {
          "teks": "Kiko lompat ke batu.",
          "sukuKata": "Ki·ko lom·pat ke ba·tu."
        },
        {
          "teks": "Lho, batu itu punya mata!",
          "sukuKata": "Lho, ba·tu i·tu pu·nya ma·ta!"
        },
        {
          "teks": "Oh, itu kuda nil!",
          "sukuKata": "Oh, i·tu ku·da nil!"
        },
        {
          "teks": "Hidung kuda nil gatal.",
          "sukuKata": "Hi·dung ku·da nil ga·tal."
        },
        {
          "teks": "Kuda nil bersin.",
          "sukuKata": "Ku·da nil ber·sin."
        },
        {
          "teks": "Kiko terbang ke sana!",
          "sukuKata": "Ki·ko ter·bang ke sa·na!"
        },
        {
          "teks": "Untung ada rumput empuk.",
          "sukuKata": "Un·tung a·da rum·put em·puk."
        },
        {
          "teks": "“Hore, aku sampai!”",
          "sukuKata": "“Ho·re, a·ku sam·pai!”"
        }
      ],
      "narator": "Kiko lompat ke batu. Lho, batu itu punya mata! Oh, itu kuda nil! Hidung kuda nil gatal. Kuda nil bersin. Kiko terbang ke sana! Untung ada rumput empuk. “Hore, aku sampai!”",
      "berikutnya": "06-desa",
      "tantangan": {
        "tingkat": 4,
        "jenis": "kalimat",
        "setelah": 3,
        "perintah": {
          "teks": "Kuda nil mau apa?",
          "sukuKata": "Ku·da nil ma·u a·pa?"
        },
        "opsi": [
          "Kuda nil bersin.",
          "Kuda nil tidur.",
          "Kiko bersin."
        ],
        "jawaban": [
          "Kuda nil bersin."
        ],
        "bacaan": "Ku·da nil ber·sin.",
        "petunjuk": [
          {
            "teks": "Hidung kuda nil gatal.",
            "sukuKata": "Hi·dung ku·da nil ga·tal."
          }
        ]
      }
    },
    "06-desa": {
      "judul": "Kiko pulang",
      "video": "assets/video/06-desa.mp4",
      "ulang": false,
      "visual": "Di desa, Ibu menempel poster dengan gambar Kiko yang jelek, berkumis miring dan bertelinga tidak sama besar. Tulisan dua baris “DI CARI” dan “KIKO” ditambahkan lewat HTML. Kiko tertawa lalu melompat kecil ke pelukan Ibu. Tampilkan poin, lencana, dan MAIN LAGI.",
      "kalimat": [
        {
          "teks": "Kiko lihat Ibu di desa.",
          "sukuKata": "Ki·ko li·hat I·bu di de·sa."
        },
        {
          "teks": "Ibu tempel satu poster.",
          "sukuKata": "I·bu tem·pel sa·tu pos·ter."
        },
        {
          "teks": "Itu gambar Kiko!",
          "sukuKata": "I·tu gam·bar Ki·ko!"
        },
        {
          "teks": "“Kok kumis Kiko miring?”",
          "sukuKata": "“Kok ku·mis Ki·ko mi·ring?”"
        },
        {
          "teks": "Kiko pun tertawa.",
          "sukuKata": "Ki·ko pun ter·ta·wa."
        },
        {
          "teks": "“Ibu, aku di sini!”",
          "sukuKata": "“I·bu, a·ku di si·ni!”"
        },
        {
          "teks": "Ibu peluk Kiko.",
          "sukuKata": "I·bu pe·luk Ki·ko."
        },
        {
          "teks": "“Ibu juga cari kamu, Nak.”",
          "sukuKata": "“I·bu ju·ga ca·ri ka·mu, Nak.”"
        },
        {
          "teks": "“Yuk, kita pulang.”",
          "sukuKata": "“Yuk, ki·ta pu·lang.”"
        }
      ],
      "narator": "Kiko lihat Ibu di desa. Ibu tempel satu poster. Itu gambar Kiko! “Kok kumis Kiko miring?” Kiko pun tertawa. “Ibu, aku di sini!” Ibu peluk Kiko. “Ibu juga cari kamu, Nak.” “Yuk, kita pulang.”",
      "pujian": "Hore, Kiko sudah pulang!",
      "cobaLagi": "Ayo coba jalan lain!",
      "pilihan": {
        "MAIN LAGI": "01-di-bawah-pohon"
      },
      "tantangan": null
    }
  }
};
