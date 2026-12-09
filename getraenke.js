/*
 * ===========================================================
 *  GETRÄNKEKARTE – INHALTE
 *  Nur diese Datei bearbeiten, um Getränke zu ändern.
 *
 *  Aufbau je Getränk:
 *    name      – Anzeigename (Pflicht)
 *    bild      – Dateiname im Ordner img/ (optional)
 *    info      – kurze Beschreibung (optional)
 *    zutaten   – Liste der Zutaten (optional)
 *    schritte  – Liste der Zubereitungsschritte (optional)
 *    hinweis   – Kleingedrucktes (optional)
 *    tags      – z. B. ["alkoholfrei"] (optional)
 *    verfuegbar: false  – blendet das Getränk aus, ohne es zu löschen
 * ===========================================================
 */
window.KARTE = {
  titel: "Getränkekarte",
  untertitel: "Schön, dass du da bist – such dir etwas aus!",

  kategorien: [
    {
      id: "bier",
      name: "Biere",
      getraenke: [
        {
          name: "Krombacher Pils",
          bild: "krombacher-pils.jpg",
          info: "Die 100% natürlichen Zutaten und das berühmte Felsquellwasser machen Krombacher Pils zu einem natürlich-frischen Pils Genuss - feinherb und voll im Geschmack."
        },
        {
          name: "Benediktiner Weißbier",
          bild: "benediktiner-weissbier.jpg",
          info: "Mit größtem Respekt vor der Natur gebraut, überzeugt es mit besten Zutaten und einem vollmundigen Geschmack. Die fruchtigen Akzente und die gleichmäßige Hefetrübung machen es zu einem himmlischen Genuss. Ein Weißbier, das man am besten so genießt, wie es gebraut wurde: mit Zeit für das Gute."
        },
        {
          name: "Bolten Alt",
          bild: "bolten-alt.jpg",
          info: "Das Malz, das milde Brauwasser und eine besondere Komposition aus zwei Hopfensorten sorgen für einen vollen, aromatischen Altbiergeschmack mit fein-süffiger Hopfennote, leicht milder und subtiler Süße – ohne jedoch herb zu schmecken. Insgesamt ein ungewöhnlich aromenreicher Charakter."
        },
        {
          name: "Duckstein",
          bild: "duckstein.jpg",
          info: "Das Duckstein Original ist eine obergärige Bierspezialität. Den weich karamelligen Geschmack bekommt es durch ein spezielles Kristallmalz. Die leichte Bitternote und die fruchtigen Aromen verdankt es dem Hallertauer-Hopfen und der besonderen, obergärigen Hefe. Traditionell auf Buchenholz gereift."
        },
        {
          name: "Erdinger alkoholfrei",
          bild: "erdinger-alkoholfrei.jpg",
          tags: ["alkoholfrei"],
          info: "Würzige Malznoten harmonieren hervorragend mit karamellig-süßlichen Nuancen. Ergänzt wird das Genusserlebnis durch die anregende Bittere des Aromahopfens und einen Hauch leichter, fruchtiger Säure. Ob als Belohnung, wenn’s anstrengend war, oder aus purer Lust auf vollmundige Erfrischung."
        },
        {
          name: "Gösser Naturradler 0,0%",
          bild: "goesser-naturradler.jpg",
          tags: ["alkoholfrei"],
          info: "Spritzige Zitronennoten treffen auf den charakteristischen Geschmack von Gösser und sorgen für eine harmonische Balance aus Frische und Biergenuss. Mit 0,0% Alkohol passt Gösser Naturradler 0,0% zu jeder Gelegenheit, bei der bewusster Genuss im Mittelpunkt steht."
        }
      ]
    },

    {
      id: "longdrinks",
      name: "Longdrinks",
      getraenke: [
        {
          name: "Gin Tonic",
          bild: "gin-tonic.jpg",
          schritte: [
            "Longdrinkglas mit Eiswürfeln füllen",
            "Gin* (4 cl) hinzugeben",
            "Mit Schweppes Indian Tonic Water (16 cl) auffüllen",
            "Mit Zitronenzeste garnieren"
          ],
          hinweis: "* Schweppes empfiehlt klassische Gins: Bombay Sapphire, Finsbury Platinum, Tanqueray London Dry Gin, Bulldog London Dry Gin, Beefeater 24, Gordon's London Dry Gin"
        },
        {
          name: "Havana Club „Cuba Libre“",
          bild: "cuba-libre.jpg",
          schritte: [
            "Glas mit Eiswürfeln füllen",
            "5 cl Havana Club hinzutun",
            "½ Limettenscheibe einlegen und vorher ein paar Tropfen eintröpfeln",
            "Glas mit Coca-Cola auffüllen",
            "Mit der anderen ½ Limettenscheibe den Glasrand garnieren"
          ]
        },
        {
          name: "Havana Club „Virgin Mojito“",
          bild: "virgin-mojito.jpg",
          varianten: [
            {
              titel: "Zubereitung Variante 1",
              schritte: [
                "2 TL weißen Rohrzucker mit frischem Limettensaft im Glas vermischen",
                "Minzblätter in dem Zucker-Limettensaft-Gemisch zerstoßen",
                "Eiswürfel und 5 cl Havana Club hinzutun",
                "Glas mit Mineralwasser auffüllen und mit einem Minzzweig garnieren"
              ]
            },
            {
              titel: "Zubereitung Variante 2",
              schritte: [
                "Glas mit Eiswürfeln füllen",
                "5 cl Havana Club hinzufügen",
                "Mit Schweppes Virgin Mojito auffüllen",
                "Beliebig mit Minzblättern und Limettenscheiben garnieren"
              ]
            }
          ]
        },
        {
          name: "Mojito",
          bild: "mojito.jpg",
          schritte: [
            "Weißen Rum (5 cl), Limettensaft (25 ml), Sodawasser (25 ml) und weißen Zucker (2 TL) in ein Glas geben",
            "Minzblätter hinzufügen und mit einem Stößel leicht andrücken",
            "Glas mit Crushed Ice auffüllen, umrühren",
            "Mit Minzzweig und Limette garnieren"
          ]
        },
        {
          name: "Espresso Martini",
          bild: "espresso-martini.jpg",
          schritte: [
            "Eiswürfel in einen Cocktailshaker füllen",
            "Wodka (4 cl), Kaffeelikör „Kahlúa“ (3 cl) und Espresso (5 cl) dazugeben",
            "Ca. 15 Sekunden lang kräftig schütteln",
            "Cocktail durch ein Sieb in das Martiniglas gießen",
            "Schaum mit 3 Espressobohnen garnieren"
          ]
        },
        {
          name: "Aperol Spritz",
          bild: "aperol-spritz.jpg",
          schritte: [
            "Eiswürfel in ein Weinglas geben",
            "3 Teile Prosecco (9 cl) und 2 Teile Aperol (6 cl) hinzugeben",
            "Mit einem Spritzer Sodawasser (3 cl) auffüllen",
            "Mit einem Orangenschnitz garnieren"
          ]
        }
      ]
    },

    {
      id: "cocktails",
      name: "Cocktails",
      getraenke: [
        {
          name: "Frozen Daiquiri",
          bild: "frozen-daiquiri.jpg",
          schritte: [
            "Erdbeeren (100 g, gefroren), weißen Rum (4 cl), Limettensaft (2 EL), Agavendicksaft (1 EL) und weißen Zucker (2 TL) in einen Mixer geben",
            "Crushed Ice hinzugeben und erneut mixen",
            "Alles in ein Glas schütten und mit Minzzweig und Erdbeere garnieren"
          ]
        },
        {
          name: "Tequila Sunrise",
          bild: "tequila-sunrise.jpg",
          schritte: [
            "Eiswürfel in ein Cocktailglas geben",
            "Tequila (5 cl) und Orangensaft (15 cl) hinzugeben",
            "Grenadinen-Sirup langsam eingießen",
            "Mit einer Orangenscheibe verzieren (falls gewünscht noch mit einem Minzblatt und einer Kirsche)"
          ]
        },
        {
          name: "Piña Colada",
          bild: "pina-colada.jpg",
          info: "Folgende Zutaten in einen Shaker geben und kräftig schütteln:",
          zutaten: ["Eiswürfel (4)", "Rum (6 cl)", "Sahne (2 cl)", "Kokoslikör (4 cl)", "Ananassaft (12 cl)"],
          schritte: [
            "Crushed Ice ins Glas füllen",
            "Den Inhalt aus dem Shaker durch ein Barsieb eingießen",
            "Mit einem Ananasstück garnieren"
          ]
        },
        {
          name: "Sex On The Beach",
          bild: "sex-on-the-beach.jpg",
          info: "Folgende Zutaten in einen Shaker geben und kräftig schütteln:",
          zutaten: ["Eiswürfel (4)", "Wodka (4 cl)", "Pfirsichlikör (2 cl)", "Grenadine (1 cl)", "Cranberrysaft (6 cl)"],
          schritte: [
            "Crushed Ice ins Glas füllen",
            "Den Inhalt aus dem Shaker durch ein Barsieb eingießen",
            "Mit (frisch gepresstem) Orangensaft (8 cl) auffüllen",
            "Mit Orangenscheibe, Minze und Cocktailkirsche garnieren"
          ]
        },
        {
          name: "Mangaroca „Batida Passion“",
          bild: "batida-passion.jpg",
          zutaten: ["Mangaroca Batida de Côco (6 cl)", "Maracujasaft (6 cl)", "Eiswürfel", "Minzblätter"],
          schritte: [
            "Mangaroca Batida de Côco und Maracujasaft in ein Glas mit Eiswürfeln geben",
            "Mit frischer Minze dekorieren und den Sommer genießen"
          ]
        }
      ]
    },

    {
      id: "weine",
      name: "Weine",
      bild: "weine.jpg",
      getraenke: [
        {
          name: "Blanc de Noir",
          info: "Der weißgepresste Zweigelt besticht durch feinfruchtige Beeren und Zitrusfrüchte, ein animierendes Säurespiel. Am Gaumen fruchtbetont und mineralisch. Macht Lust auf mehr! Feiner Begleiter zu mediterranen und asiatisch inspirierten Gerichten."
        },
        {
          name: "Grüner Veltliner",
          info: "Der klassische Grüne Veltliner von 40-jährigen Reben: feine Grapefruit- und Tabaknoten, pfeffrige Würze mit deutlicher Mineralik, saftig mit viel Tiefgang. Empfehlenswert zur typischen österreichischen Küche sowie zu Fisch- und Geflügelgerichten."
        },
        {
          name: "Falko",
          info: "Cuvée aus Muskateller, Welschriesling und einem Schuss Sauvignon Blanc. Frisch und duftig, der Frühling im Glas! Noten von Flieder und Holunderblüten wechseln mit fruchtigen Aromen, gute Säureunterstützung verleiht dem Wein einen schönen Trinkfluss. Ein belebender Aperitif, ein feiner Speisenbegleiter und die beste Wahl für gesellige Stunden."
        }
      ]
    },

    {
      id: "spirituosen",
      name: "Spirituosen",
      bild: "spirituosen.jpg",
      getraenke: [
        { name: "Asbach Uralt" },
        { name: "Mariacron" },
        { name: "Williams Christ Birnenbrand" },
        { name: "Veterano" },
        { name: "Ouzo 12" },
        { name: "Fernet-Branca" }
      ]
    }
  ]
};
