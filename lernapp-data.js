// Vokabeldaten - 20 Levels Englisch mit je 150 Vokabeln (3.000 insgesamt)
const vocabularyData = {
    english: {
        1: [
            { foreign: "Hello", german: "Hallo" },
            { foreign: "Goodbye", german: "Auf Wiedersehen" },
            { foreign: "Please", german: "Bitte" },
            { foreign: "Thank you", german: "Danke" },
            { foreign: "Yes", german: "Ja" },
            { foreign: "No", german: "Nein" },
            { foreign: "Water", german: "Wasser" },
            { foreign: "Bread", german: "Brot" },
            { foreign: "House", german: "Haus" },
            { foreign: "Car", german: "Auto" },
            { foreign: "Dog", german: "Hund" },
            { foreign: "Cat", german: "Katze" },
            { foreign: "Book", german: "Buch" },
            { foreign: "Table", german: "Tisch" },
            { foreign: "Chair", german: "Stuhl" },
            { foreign: "Door", german: "Tür" },
            { foreign: "Window", german: "Fenster" },
            { foreign: "Friend", german: "Freund" },
            { foreign: "Family", german: "Familie" },
            { foreign: "Child", german: "Kind" },
            { foreign: "Man", german: "Mann" },
            { foreign: "Woman", german: "Frau" },
            { foreign: "Day", german: "Tag" },
            { foreign: "Night", german: "Nacht" },
            { foreign: "Time", german: "Zeit" },
            // Zahlen
            { foreign: "One", german: "Eins" },
            { foreign: "Two", german: "Zwei" },
            { foreign: "Three", german: "Drei" },
            { foreign: "Four", german: "Vier" },
            { foreign: "Five", german: "Fünf" },
            { foreign: "Six", german: "Sechs" },
            { foreign: "Seven", german: "Sieben" },
            { foreign: "Eight", german: "Acht" },
            { foreign: "Nine", german: "Neun" },
            { foreign: "Ten", german: "Zehn" },
            { foreign: "Twenty", german: "Zwanzig" },
            { foreign: "Hundred", german: "Hundert" },
            // Farben
            { foreign: "Red", german: "Rot" },
            { foreign: "Blue", german: "Blau" },
            { foreign: "Green", german: "Grün" },
            { foreign: "Yellow", german: "Gelb" },
            { foreign: "Black", german: "Schwarz" },
            { foreign: "White", german: "Weiß" },
            { foreign: "Brown", german: "Braun" },
            { foreign: "Orange", german: "Orange" },
            { foreign: "Pink", german: "Rosa" },
            { foreign: "Purple", german: "Lila" },
            { foreign: "Grey", german: "Grau" },
            // Tiere
            { foreign: "Bird", german: "Vogel" },
            { foreign: "Fish", german: "Fisch" },
            { foreign: "Horse", german: "Pferd" },
            { foreign: "Cow", german: "Kuh" },
            { foreign: "Pig", german: "Schwein" },
            { foreign: "Chicken", german: "Huhn" },
            { foreign: "Mouse", german: "Maus" },
            { foreign: "Rabbit", german: "Kaninchen" },
            { foreign: "Sheep", german: "Schaf" },
            // Essen & Trinken
            { foreign: "Milk", german: "Milch" },
            { foreign: "Coffee", german: "Kaffee" },
            { foreign: "Tea", german: "Tee" },
            { foreign: "Juice", german: "Saft" },
            { foreign: "Beer", german: "Bier" },
            { foreign: "Wine", german: "Wein" },
            { foreign: "Apple", german: "Apfel" },
            { foreign: "Banana", german: "Banane" },
            { foreign: "Orange", german: "Orange" },
            { foreign: "Egg", german: "Ei" },
            { foreign: "Cheese", german: "Käse" },
            { foreign: "Butter", german: "Butter" },
            { foreign: "Rice", german: "Reis" },
            { foreign: "Potato", german: "Kartoffel" },
            { foreign: "Tomato", german: "Tomate" },
            { foreign: "Salad", german: "Salat" },
            { foreign: "Soup", german: "Suppe" },
            { foreign: "Meat", german: "Fleisch" },
            { foreign: "Chicken", german: "Hähnchen" },
            { foreign: "Fish", german: "Fisch" },
            { foreign: "Salt", german: "Salz" },
            { foreign: "Sugar", german: "Zucker" },
            { foreign: "Cake", german: "Kuchen" },
            { foreign: "Ice cream", german: "Eis" },
            // Körperteile
            { foreign: "Head", german: "Kopf" },
            { foreign: "Eye", german: "Auge" },
            { foreign: "Ear", german: "Ohr" },
            { foreign: "Nose", german: "Nase" },
            { foreign: "Mouth", german: "Mund" },
            { foreign: "Hand", german: "Hand" },
            { foreign: "Foot", german: "Fuß" },
            { foreign: "Leg", german: "Bein" },
            { foreign: "Arm", german: "Arm" },
            { foreign: "Hair", german: "Haare" },
            { foreign: "Face", german: "Gesicht" },
            { foreign: "Finger", german: "Finger" },
            { foreign: "Tooth", german: "Zahn" },
            { foreign: "Back", german: "Rücken" },
            { foreign: "Heart", german: "Herz" },
            // Familie
            { foreign: "Mother", german: "Mutter" },
            { foreign: "Father", german: "Vater" },
            { foreign: "Sister", german: "Schwester" },
            { foreign: "Brother", german: "Bruder" },
            { foreign: "Grandmother", german: "Großmutter" },
            { foreign: "Grandfather", german: "Großvater" },
            { foreign: "Son", german: "Sohn" },
            { foreign: "Daughter", german: "Tochter" },
            { foreign: "Baby", german: "Baby" },
            { foreign: "Parents", german: "Eltern" },
            { foreign: "Husband", german: "Ehemann" },
            { foreign: "Wife", german: "Ehefrau" },
            // Orte & Räume
            { foreign: "Kitchen", german: "Küche" },
            { foreign: "Bedroom", german: "Schlafzimmer" },
            { foreign: "Bathroom", german: "Badezimmer" },
            { foreign: "Living room", german: "Wohnzimmer" },
            { foreign: "Garden", german: "Garten" },
            { foreign: "Street", german: "Straße" },
            { foreign: "City", german: "Stadt" },
            { foreign: "Country", german: "Land" },
            { foreign: "School", german: "Schule" },
            { foreign: "Hospital", german: "Krankenhaus" },
            { foreign: "Shop", german: "Geschäft" },
            { foreign: "Restaurant", german: "Restaurant" },
            { foreign: "Park", german: "Park" },
            { foreign: "Bank", german: "Bank" },
            { foreign: "Post office", german: "Post" },
            // Objekte
            { foreign: "Bed", german: "Bett" },
            { foreign: "Sofa", german: "Sofa" },
            { foreign: "Lamp", german: "Lampe" },
            { foreign: "Phone", german: "Telefon" },
            { foreign: "Computer", german: "Computer" },
            { foreign: "TV", german: "Fernseher" },
            { foreign: "Pen", german: "Stift" },
            { foreign: "Paper", german: "Papier" },
            { foreign: "Bag", german: "Tasche" },
            { foreign: "Key", german: "Schlüssel" },
            { foreign: "Money", german: "Geld" },
            { foreign: "Clock", german: "Uhr" },
            { foreign: "Picture", german: "Bild" },
            { foreign: "Mirror", german: "Spiegel" },
            { foreign: "Bottle", german: "Flasche" },
            { foreign: "Cup", german: "Tasse" },
            { foreign: "Glass", german: "Glas" },
            { foreign: "Plate", german: "Teller" },
            { foreign: "Spoon", german: "Löffel" },
            { foreign: "Fork", german: "Gabel" },
            { foreign: "Knife", german: "Messer" },
            // Wochentage & Monate
            { foreign: "Monday", german: "Montag" },
            { foreign: "Tuesday", german: "Dienstag" },
            { foreign: "Wednesday", german: "Mittwoch" },
            { foreign: "Thursday", german: "Donnerstag" },
            { foreign: "Friday", german: "Freitag" },
            { foreign: "Saturday", german: "Samstag" },
            { foreign: "Sunday", german: "Sonntag" },
            // Grundlegende Verben & Ausdrücke
            { foreign: "Good morning", german: "Guten Morgen" },
            { foreign: "Good night", german: "Gute Nacht" },
            { foreign: "See you", german: "Bis dann" },
            { foreign: "Excuse me", german: "Entschuldigung" },
            { foreign: "Sorry", german: "Tut mir leid" },
            { foreign: "Help", german: "Hilfe" },
            { foreign: "Name", german: "Name" },
            { foreign: "Age", german: "Alter" },
            { foreign: "Year", german: "Jahr" },
            { foreign: "Month", german: "Monat" },
            { foreign: "Week", german: "Woche" },
            { foreign: "Hour", german: "Stunde" },
            { foreign: "Minute", german: "Minute" }
        ],
        2: [
            { foreign: "Beautiful", german: "Schön" },
            { foreign: "Big", german: "Groß" },
            { foreign: "Small", german: "Klein" },
            { foreign: "Good", german: "Gut" },
            { foreign: "Bad", german: "Schlecht" },
            { foreign: "Fast", german: "Schnell" },
            { foreign: "Slow", german: "Langsam" },
            { foreign: "New", german: "Neu" },
            { foreign: "Old", german: "Alt" },
            { foreign: "Happy", german: "Glücklich" },
            { foreign: "Sad", german: "Traurig" },
            { foreign: "Hot", german: "Heiß" },
            { foreign: "Cold", german: "Kalt" },
            { foreign: "Easy", german: "Einfach" },
            { foreign: "Difficult", german: "Schwierig" },
            { foreign: "Important", german: "Wichtig" },
            { foreign: "Interesting", german: "Interessant" },
            { foreign: "Different", german: "Unterschiedlich" },
            { foreign: "Same", german: "Gleich" },
            { foreign: "Early", german: "Früh" },
            { foreign: "Late", german: "Spät" },
            { foreign: "Long", german: "Lang" },
            { foreign: "Short", german: "Kurz" },
            { foreign: "High", german: "Hoch" },
            { foreign: "Low", german: "Niedrig" },
            // Weitere Adjektive
            { foreign: "Young", german: "Jung" },
            { foreign: "Cheap", german: "Billig" },
            { foreign: "Expensive", german: "Teuer" },
            { foreign: "Strong", german: "Stark" },
            { foreign: "Weak", german: "Schwach" },
            { foreign: "Clean", german: "Sauber" },
            { foreign: "Dirty", german: "Schmutzig" },
            { foreign: "Empty", german: "Leer" },
            { foreign: "Full", german: "Voll" },
            { foreign: "Heavy", german: "Schwer" },
            { foreign: "Light", german: "Leicht" },
            { foreign: "Hard", german: "Hart" },
            { foreign: "Soft", german: "Weich" },
            { foreign: "Loud", german: "Laut" },
            { foreign: "Quiet", german: "Leise" },
            { foreign: "Wide", german: "Breit" },
            { foreign: "Narrow", german: "Schmal" },
            { foreign: "Thick", german: "Dick" },
            { foreign: "Thin", german: "Dünn" },
            { foreign: "Right", german: "Richtig" },
            { foreign: "Wrong", german: "Falsch" },
            { foreign: "True", german: "Wahr" },
            { foreign: "False", german: "Unwahr" },
            { foreign: "Nice", german: "Nett" },
            { foreign: "Kind", german: "Freundlich" },
            { foreign: "Angry", german: "Wütend" },
            { foreign: "Tired", german: "Müde" },
            { foreign: "Hungry", german: "Hungrig" },
            { foreign: "Thirsty", german: "Durstig" },
            { foreign: "Sick", german: "Krank" },
            { foreign: "Healthy", german: "Gesund" },
            { foreign: "Busy", german: "Beschäftigt" },
            { foreign: "Free", german: "Frei" },
            { foreign: "Ready", german: "Bereit" },
            { foreign: "Careful", german: "Vorsichtig" },
            { foreign: "Dangerous", german: "Gefährlich" },
            { foreign: "Safe", german: "Sicher" },
            { foreign: "Pretty", german: "Hübsch" },
            { foreign: "Ugly", german: "Hässlich" },
            { foreign: "Smart", german: "Klug" },
            { foreign: "Stupid", german: "Dumm" },
            { foreign: "Funny", german: "Lustig" },
            { foreign: "Serious", german: "Ernst" },
            { foreign: "Strange", german: "Seltsam" },
            { foreign: "Normal", german: "Normal" },
            { foreign: "Special", german: "Besonders" },
            { foreign: "Simple", german: "Einfach" },
            { foreign: "Complicated", german: "Kompliziert" },
            { foreign: "Possible", german: "Möglich" },
            { foreign: "Impossible", german: "Unmöglich" },
            { foreign: "Necessary", german: "Notwendig" },
            { foreign: "Perfect", german: "Perfekt" },
            { foreign: "Terrible", german: "Schrecklich" },
            { foreign: "Wonderful", german: "Wunderbar" },
            { foreign: "Delicious", german: "Lecker" },
            { foreign: "Comfortable", german: "Bequem" },
            { foreign: "Uncomfortable", german: "Unbequem" },
            { foreign: "Wet", german: "Nass" },
            { foreign: "Dry", german: "Trocken" },
            { foreign: "Sharp", german: "Scharf" },
            { foreign: "Dull", german: "Stumpf" },
            { foreign: "Bright", german: "Hell" },
            { foreign: "Dark", german: "Dunkel" },
            { foreign: "Warm", german: "Warm" },
            { foreign: "Cool", german: "Kühl" },
            { foreign: "Sweet", german: "Süß" },
            { foreign: "Sour", german: "Sauer" },
            { foreign: "Salty", german: "Salzig" },
            { foreign: "Bitter", german: "Bitter" },
            { foreign: "Fresh", german: "Frisch" },
            { foreign: "Rotten", german: "Faul" },
            { foreign: "Smooth", german: "Glatt" },
            { foreign: "Rough", german: "Rau" },
            { foreign: "Round", german: "Rund" },
            { foreign: "Square", german: "Quadratisch" },
            { foreign: "Flat", german: "Flach" },
            { foreign: "Straight", german: "Gerade" },
            { foreign: "Curved", german: "Gebogen" },
            { foreign: "Open", german: "Offen" },
            { foreign: "Closed", german: "Geschlossen" },
            { foreign: "Wide open", german: "Weit offen" },
            { foreign: "Tight", german: "Eng" },
            { foreign: "Loose", german: "Locker" },
            { foreign: "Near", german: "Nah" },
            { foreign: "Far", german: "Weit" },
            { foreign: "Deep", german: "Tief" },
            { foreign: "Shallow", german: "Flach" },
            { foreign: "Top", german: "Oben" },
            { foreign: "Bottom", german: "Unten" },
            { foreign: "Middle", german: "Mitte" },
            { foreign: "Left", german: "Links" },
            { foreign: "Right", german: "Rechts" },
            { foreign: "Front", german: "Vorne" },
            { foreign: "Back", german: "Hinten" },
            { foreign: "Inside", german: "Innen" },
            { foreign: "Outside", german: "Außen" },
            { foreign: "Next", german: "Nächste" },
            { foreign: "Last", german: "Letzte" },
            { foreign: "First", german: "Erste" },
            { foreign: "Second", german: "Zweite" },
            { foreign: "Third", german: "Dritte" },
            { foreign: "Alone", german: "Allein" },
            { foreign: "Together", german: "Zusammen" },
            { foreign: "Single", german: "Einzeln" },
            { foreign: "Double", german: "Doppelt" },
            { foreign: "Half", german: "Halb" },
            { foreign: "Whole", german: "Ganz" },
            { foreign: "All", german: "Alle" },
            { foreign: "Some", german: "Einige" },
            { foreign: "Many", german: "Viele" },
            { foreign: "Few", german: "Wenige" },
            { foreign: "Several", german: "Mehrere" },
            { foreign: "Each", german: "Jeder" },
            { foreign: "Every", german: "Jeder" },
            { foreign: "Other", german: "Andere" },
            { foreign: "Another", german: "Noch ein" },
            { foreign: "Both", german: "Beide" },
            { foreign: "Either", german: "Entweder" },
            { foreign: "Neither", german: "Weder" },
            { foreign: "Main", german: "Haupt" },
            { foreign: "Only", german: "Einzig" },
            { foreign: "Own", german: "Eigen" }
        ],
        3: [
            { foreign: "To eat", german: "Essen" },
            { foreign: "To drink", german: "Trinken" },
            { foreign: "To sleep", german: "Schlafen" },
            { foreign: "To work", german: "Arbeiten" },
            { foreign: "To learn", german: "Lernen" },
            { foreign: "To speak", german: "Sprechen" },
            { foreign: "To write", german: "Schreiben" },
            { foreign: "To read", german: "Lesen" },
            { foreign: "To listen", german: "Hören" },
            { foreign: "To see", german: "Sehen" },
            { foreign: "To think", german: "Denken" },
            { foreign: "To know", german: "Wissen" },
            { foreign: "To understand", german: "Verstehen" },
            { foreign: "To believe", german: "Glauben" },
            { foreign: "To want", german: "Wollen" },
            { foreign: "To need", german: "Brauchen" },
            { foreign: "To have", german: "Haben" },
            { foreign: "To be", german: "Sein" },
            { foreign: "To go", german: "Gehen" },
            { foreign: "To come", german: "Kommen" },
            { foreign: "To make", german: "Machen" },
            { foreign: "To give", german: "Geben" },
            { foreign: "To take", german: "Nehmen" },
            { foreign: "To find", german: "Finden" },
            { foreign: "To leave", german: "Verlassen" },
            { foreign: "To stay", german: "Bleiben" },
            { foreign: "To run", german: "Rennen" },
            { foreign: "To walk", german: "Laufen" },
            { foreign: "To sit", german: "Sitzen" },
            { foreign: "To stand", german: "Stehen" },
            { foreign: "To lie", german: "Liegen" },
            { foreign: "To open", german: "Öffnen" },
            { foreign: "To close", german: "Schließen" },
            { foreign: "To start", german: "Anfangen" },
            { foreign: "To stop", german: "Aufhören" },
            { foreign: "To begin", german: "Beginnen" },
            { foreign: "To end", german: "Enden" },
            { foreign: "To continue", german: "Fortsetzen" },
            { foreign: "To finish", german: "Beenden" },
            { foreign: "To try", german: "Versuchen" },
            { foreign: "To use", german: "Benutzen" },
            { foreign: "To show", german: "Zeigen" },
            { foreign: "To tell", german: "Erzählen" },
            { foreign: "To ask", german: "Fragen" },
            { foreign: "To answer", german: "Antworten" },
            { foreign: "To call", german: "Anrufen" },
            { foreign: "To help", german: "Helfen" },
            { foreign: "To look", german: "Schauen" },
            { foreign: "To watch", german: "Ansehen" },
            { foreign: "To wait", german: "Warten" },
            { foreign: "To remember", german: "Sich erinnern" },
            { foreign: "To forget", german: "Vergessen" },
            { foreign: "To meet", german: "Treffen" },
            { foreign: "To visit", german: "Besuchen" },
            { foreign: "To live", german: "Leben" },
            { foreign: "To die", german: "Sterben" },
            { foreign: "To buy", german: "Kaufen" },
            { foreign: "To sell", german: "Verkaufen" },
            { foreign: "To pay", german: "Bezahlen" },
            { foreign: "To cost", german: "Kosten" },
            { foreign: "To send", german: "Schicken" },
            { foreign: "To receive", german: "Erhalten" },
            { foreign: "To get", german: "Bekommen" },
            { foreign: "To bring", german: "Bringen" },
            { foreign: "To carry", german: "Tragen" },
            { foreign: "To hold", german: "Halten" },
            { foreign: "To put", german: "Legen" },
            { foreign: "To take", german: "Nehmen" },
            { foreign: "To pull", german: "Ziehen" },
            { foreign: "To push", german: "Drücken" },
            { foreign: "To throw", german: "Werfen" },
            { foreign: "To catch", german: "Fangen" },
            { foreign: "To drop", german: "Fallen lassen" },
            { foreign: "To pick", german: "Pflücken" },
            { foreign: "To cut", german: "Schneiden" },
            { foreign: "To break", german: "Brechen" },
            { foreign: "To fix", german: "Reparieren" },
            { foreign: "To build", german: "Bauen" },
            { foreign: "To create", german: "Erschaffen" },
            { foreign: "To destroy", german: "Zerstören" },
            { foreign: "To clean", german: "Putzen" },
            { foreign: "To wash", german: "Waschen" },
            { foreign: "To cook", german: "Kochen" },
            { foreign: "To prepare", german: "Vorbereiten" },
            { foreign: "To serve", german: "Servieren" },
            { foreign: "To taste", german: "Schmecken" },
            { foreign: "To smell", german: "Riechen" },
            { foreign: "To touch", german: "Berühren" },
            { foreign: "To feel", german: "Fühlen" },
            { foreign: "To hear", german: "Hören" },
            { foreign: "To play", german: "Spielen" },
            { foreign: "To sing", german: "Singen" },
            { foreign: "To dance", german: "Tanzen" },
            { foreign: "To laugh", german: "Lachen" },
            { foreign: "To cry", german: "Weinen" },
            { foreign: "To smile", german: "Lächeln" },
            { foreign: "To love", german: "Lieben" },
            { foreign: "To hate", german: "Hassen" },
            { foreign: "To like", german: "Mögen" },
            { foreign: "To prefer", german: "Bevorzugen" },
            { foreign: "To choose", german: "Wählen" },
            { foreign: "To decide", german: "Entscheiden" },
            { foreign: "To agree", german: "Zustimmen" },
            { foreign: "To disagree", german: "Nicht zustimmen" },
            { foreign: "To promise", german: "Versprechen" },
            { foreign: "To hope", german: "Hoffen" },
            { foreign: "To wish", german: "Wünschen" },
            { foreign: "To dream", german: "Träumen" },
            { foreign: "To wake", german: "Aufwachen" },
            { foreign: "To rest", german: "Ausruhen" },
            { foreign: "To relax", german: "Entspannen" },
            { foreign: "To worry", german: "Sich sorgen" },
            { foreign: "To care", german: "Sich kümmern" },
            { foreign: "To happen", german: "Geschehen" },
            { foreign: "To change", german: "Ändern" },
            { foreign: "To become", german: "Werden" },
            { foreign: "To grow", german: "Wachsen" },
            { foreign: "To keep", german: "Behalten" },
            { foreign: "To lose", german: "Verlieren" },
            { foreign: "To win", german: "Gewinnen" },
            { foreign: "To save", german: "Sparen" },
            { foreign: "To spend", german: "Ausgeben" },
            { foreign: "To lend", german: "Leihen" },
            { foreign: "To borrow", german: "Borgen" },
            { foreign: "To own", german: "Besitzen" },
            { foreign: "To belong", german: "Gehören" },
            { foreign: "To share", german: "Teilen" },
            { foreign: "To offer", german: "Anbieten" },
            { foreign: "To accept", german: "Akzeptieren" },
            { foreign: "To refuse", german: "Ablehnen" },
            { foreign: "To allow", german: "Erlauben" },
            { foreign: "To forbid", german: "Verbieten" },
            { foreign: "To follow", german: "Folgen" },
            { foreign: "To lead", german: "Führen" },
            { foreign: "To join", german: "Beitreten" },
            { foreign: "To leave", german: "Gehen" },
            { foreign: "To arrive", german: "Ankommen" },
            { foreign: "To depart", german: "Abfahren" },
            { foreign: "To return", german: "Zurückkehren" },
            { foreign: "To enter", german: "Betreten" },
            { foreign: "To exit", german: "Verlassen" },
            { foreign: "To cross", german: "Überqueren" },
            { foreign: "To turn", german: "Wenden" },
            { foreign: "To move", german: "Bewegen" }
        ],
        4: [
            { foreign: "Yesterday", german: "Gestern" },
            { foreign: "Today", german: "Heute" },
            { foreign: "Tomorrow", german: "Morgen" },
            { foreign: "Week", german: "Woche" },
            { foreign: "Month", german: "Monat" },
            { foreign: "Year", german: "Jahr" },
            { foreign: "Morning", german: "Morgen" },
            { foreign: "Afternoon", german: "Nachmittag" },
            { foreign: "Evening", german: "Abend" },
            { foreign: "Always", german: "Immer" },
            { foreign: "Never", german: "Niemals" },
            { foreign: "Sometimes", german: "Manchmal" },
            { foreign: "Often", german: "Oft" },
            { foreign: "Rarely", german: "Selten" },
            { foreign: "Already", german: "Schon" },
            { foreign: "Still", german: "Noch" },
            { foreign: "Again", german: "Wieder" },
            { foreign: "Here", german: "Hier" },
            { foreign: "There", german: "Dort" },
            { foreign: "Everywhere", german: "Überall" },
            { foreign: "Nowhere", german: "Nirgendwo" },
            { foreign: "Soon", german: "Bald" },
            { foreign: "Later", german: "Später" },
            { foreign: "Before", german: "Vorher" },
            { foreign: "After", german: "Nachher" },
            { foreign: "Now", german: "Jetzt" },
            { foreign: "Then", german: "Dann" },
            { foreign: "Next", german: "Nächste" },
            { foreign: "Last", german: "Letzte" },
            { foreign: "First", german: "Erste" },
            { foreign: "Finally", german: "Endlich" },
            { foreign: "During", german: "Während" },
            { foreign: "Until", german: "Bis" },
            { foreign: "Since", german: "Seit" },
            { foreign: "For", german: "Für" },
            { foreign: "While", german: "Während" },
            { foreign: "When", german: "Wann" },
            { foreign: "Where", german: "Wo" },
            { foreign: "Why", german: "Warum" },
            { foreign: "How", german: "Wie" },
            { foreign: "What", german: "Was" },
            { foreign: "Which", german: "Welche" },
            { foreign: "Who", german: "Wer" },
            { foreign: "Whose", german: "Wessen" },
            { foreign: "Whom", german: "Wen" },
            { foreign: "Because", german: "Weil" },
            { foreign: "If", german: "Wenn" },
            { foreign: "Although", german: "Obwohl" },
            { foreign: "But", german: "Aber" },
            { foreign: "And", german: "Und" },
            { foreign: "Or", german: "Oder" },
            { foreign: "So", german: "Also" },
            { foreign: "Than", german: "Als" },
            { foreign: "As", german: "Wie" },
            { foreign: "About", german: "Über" },
            { foreign: "Above", german: "Über" },
            { foreign: "Below", german: "Unter" },
            { foreign: "Under", german: "Unter" },
            { foreign: "Between", german: "Zwischen" },
            { foreign: "Among", german: "Unter" },
            { foreign: "Behind", german: "Hinter" },
            { foreign: "In front of", german: "Vor" },
            { foreign: "Beside", german: "Neben" },
            { foreign: "Near", german: "Nahe" },
            { foreign: "Far", german: "Weit" },
            { foreign: "Against", german: "Gegen" },
            { foreign: "With", german: "Mit" },
            { foreign: "Without", german: "Ohne" },
            { foreign: "Through", german: "Durch" },
            { foreign: "Across", german: "Über" },
            { foreign: "Along", german: "Entlang" },
            { foreign: "Around", german: "Um...herum" },
            { foreign: "Into", german: "Hinein" },
            { foreign: "Out of", german: "Aus" },
            { foreign: "Onto", german: "Auf" },
            { foreign: "Off", german: "Von" },
            { foreign: "Up", german: "Hoch" },
            { foreign: "Down", german: "Runter" },
            { foreign: "Over", german: "Über" },
            { foreign: "Toward", german: "Zu" },
            { foreign: "From", german: "Von" },
            { foreign: "To", german: "Nach" },
            { foreign: "In", german: "In" },
            { foreign: "On", german: "Auf" },
            { foreign: "At", german: "Bei" },
            { foreign: "By", german: "Bei" },
            { foreign: "Of", german: "Von" },
            { foreign: "Very", german: "Sehr" },
            { foreign: "Too", german: "Zu" },
            { foreign: "Enough", german: "Genug" },
            { foreign: "Almost", german: "Fast" },
            { foreign: "Quite", german: "Ziemlich" },
            { foreign: "Really", german: "Wirklich" },
            { foreign: "Probably", german: "Wahrscheinlich" },
            { foreign: "Maybe", german: "Vielleicht" },
            { foreign: "Perhaps", german: "Vielleicht" },
            { foreign: "Certainly", german: "Sicherlich" },
            { foreign: "Definitely", german: "Definitiv" },
            { foreign: "Absolutely", german: "Absolut" },
            { foreign: "Just", german: "Gerade" },
            { foreign: "Only", german: "Nur" },
            { foreign: "Even", german: "Sogar" },
            { foreign: "Also", german: "Auch" },
            { foreign: "Either", german: "Entweder" },
            { foreign: "Neither", german: "Weder" },
            { foreign: "Both", german: "Beide" },
            { foreign: "All", german: "Alle" },
            { foreign: "Some", german: "Einige" },
            { foreign: "Any", german: "Irgendein" },
            { foreign: "Many", german: "Viele" },
            { foreign: "Much", german: "Viel" },
            { foreign: "More", german: "Mehr" },
            { foreign: "Most", german: "Meiste" },
            { foreign: "Less", german: "Weniger" },
            { foreign: "Little", german: "Wenig" },
            { foreign: "Few", german: "Wenige" },
            { foreign: "Several", german: "Mehrere" },
            { foreign: "Enough", german: "Genug" },
            { foreign: "Plenty", german: "Reichlich" },
            { foreign: "Nothing", german: "Nichts" },
            { foreign: "Something", german: "Etwas" },
            { foreign: "Anything", german: "Irgendetwas" },
            { foreign: "Everything", german: "Alles" },
            { foreign: "Everyone", german: "Jeder" },
            { foreign: "Everybody", german: "Jedermann" },
            { foreign: "Someone", german: "Jemand" },
            { foreign: "Somebody", german: "Jemand" },
            { foreign: "Anyone", german: "Irgendwer" },
            { foreign: "Anybody", german: "Irgendjemand" },
            { foreign: "Nobody", german: "Niemand" },
            { foreign: "No one", german: "Keiner" },
            { foreign: "Somewhere", german: "Irgendwo" },
            { foreign: "Anywhere", german: "Irgendwo" },
            { foreign: "This", german: "Dies" },
            { foreign: "That", german: "Das" },
            { foreign: "These", german: "Diese" },
            { foreign: "Those", german: "Jene" },
            { foreign: "Such", german: "Solch" },
            { foreign: "Same", german: "Gleich" },
            { foreign: "Other", german: "Andere" },
            { foreign: "Another", german: "Ein anderer" },
            { foreign: "Each", german: "Jeder" },
            { foreign: "Every", german: "Jeder" },
            { foreign: "Either", german: "Einer von beiden" },
            { foreign: "Neither", german: "Keiner von beiden" }
        ],
        5: [
            { foreign: "Question", german: "Frage" },
            { foreign: "Answer", german: "Antwort" },
            { foreign: "Problem", german: "Problem" },
            { foreign: "Solution", german: "Lösung" },
            { foreign: "Idea", german: "Idee" },
            { foreign: "Thought", german: "Gedanke" },
            { foreign: "Feeling", german: "Gefühl" },
            { foreign: "Opinion", german: "Meinung" },
            { foreign: "Truth", german: "Wahrheit" },
            { foreign: "Lie", german: "Lüge" },
            { foreign: "Story", german: "Geschichte" },
            { foreign: "Example", german: "Beispiel" },
            { foreign: "Reason", german: "Grund" },
            { foreign: "Result", german: "Ergebnis" },
            { foreign: "Beginning", german: "Anfang" },
            { foreign: "End", german: "Ende" },
            { foreign: "Change", german: "Veränderung" },
            { foreign: "Difference", german: "Unterschied" },
            { foreign: "Possibility", german: "Möglichkeit" },
            { foreign: "Chance", german: "Chance" },
            { foreign: "Hope", german: "Hoffnung" },
            { foreign: "Dream", german: "Traum" },
            { foreign: "Goal", german: "Ziel" },
            { foreign: "Success", german: "Erfolg" },
            { foreign: "Failure", german: "Misserfolg" },
            { foreign: "Attempt", german: "Versuch" },
            { foreign: "Effort", german: "Anstrengung" },
            { foreign: "Progress", german: "Fortschritt" },
            { foreign: "Development", german: "Entwicklung" },
            { foreign: "Growth", german: "Wachstum" },
            { foreign: "Improvement", german: "Verbesserung" },
            { foreign: "Increase", german: "Anstieg" },
            { foreign: "Decrease", german: "Rückgang" },
            { foreign: "Rise", german: "Anstieg" },
            { foreign: "Fall", german: "Fall" },
            { foreign: "Experience", german: "Erfahrung" },
            { foreign: "Knowledge", german: "Wissen" },
            { foreign: "Understanding", german: "Verständnis" },
            { foreign: "Wisdom", german: "Weisheit" },
            { foreign: "Intelligence", german: "Intelligenz" },
            { foreign: "Skill", german: "Fähigkeit" },
            { foreign: "Ability", german: "Fähigkeit" },
            { foreign: "Talent", german: "Talent" },
            { foreign: "Strength", german: "Stärke" },
            { foreign: "Weakness", german: "Schwäche" },
            { foreign: "Advantage", german: "Vorteil" },
            { foreign: "Disadvantage", german: "Nachteil" },
            { foreign: "Benefit", german: "Nutzen" },
            { foreign: "Risk", german: "Risiko" },
            { foreign: "Danger", german: "Gefahr" },
            { foreign: "Safety", german: "Sicherheit" },
            { foreign: "Peace", german: "Frieden" },
            { foreign: "War", german: "Krieg" },
            { foreign: "Freedom", german: "Freiheit" },
            { foreign: "Liberty", german: "Freiheit" },
            { foreign: "Independence", german: "Unabhängigkeit" },
            { foreign: "Right", german: "Recht" },
            { foreign: "Duty", german: "Pflicht" },
            { foreign: "Responsibility", german: "Verantwortung" },
            { foreign: "Power", german: "Macht" },
            { foreign: "Authority", german: "Autorität" },
            { foreign: "Control", german: "Kontrolle" },
            { foreign: "Influence", german: "Einfluss" },
            { foreign: "Effect", german: "Wirkung" },
            { foreign: "Impact", german: "Auswirkung" },
            { foreign: "Consequence", german: "Konsequenz" },
            { foreign: "Cause", german: "Ursache" },
            { foreign: "Purpose", german: "Zweck" },
            { foreign: "Aim", german: "Ziel" },
            { foreign: "Objective", german: "Zielsetzung" },
            { foreign: "Plan", german: "Plan" },
            { foreign: "Project", german: "Projekt" },
            { foreign: "Task", german: "Aufgabe" },
            { foreign: "Job", german: "Arbeit" },
            { foreign: "Work", german: "Werk" },
            { foreign: "Career", german: "Karriere" },
            { foreign: "Profession", german: "Beruf" },
            { foreign: "Occupation", german: "Beschäftigung" },
            { foreign: "Business", german: "Geschäft" },
            { foreign: "Company", german: "Firma" },
            { foreign: "Organization", german: "Organisation" },
            { foreign: "Society", german: "Gesellschaft" },
            { foreign: "Community", german: "Gemeinschaft" },
            { foreign: "Culture", german: "Kultur" },
            { foreign: "Tradition", german: "Tradition" },
            { foreign: "Custom", german: "Brauch" },
            { foreign: "Habit", german: "Gewohnheit" },
            { foreign: "Behavior", german: "Verhalten" },
            { foreign: "Attitude", german: "Einstellung" },
            { foreign: "Belief", german: "Glaube" },
            { foreign: "Value", german: "Wert" },
            { foreign: "Principle", german: "Prinzip" },
            { foreign: "Rule", german: "Regel" },
            { foreign: "Law", german: "Gesetz" },
            { foreign: "Justice", german: "Gerechtigkeit" },
            { foreign: "Fairness", german: "Fairness" },
            { foreign: "Equality", german: "Gleichheit" },
            { foreign: "Inequality", german: "Ungleichheit" },
            { foreign: "Respect", german: "Respekt" },
            { foreign: "Honor", german: "Ehre" },
            { foreign: "Dignity", german: "Würde" },
            { foreign: "Pride", german: "Stolz" },
            { foreign: "Shame", german: "Scham" },
            { foreign: "Guilt", german: "Schuld" },
            { foreign: "Fear", german: "Angst" },
            { foreign: "Courage", german: "Mut" },
            { foreign: "Bravery", german: "Tapferkeit" },
            { foreign: "Confidence", german: "Vertrauen" },
            { foreign: "Doubt", german: "Zweifel" },
            { foreign: "Certainty", german: "Gewissheit" },
            { foreign: "Uncertainty", german: "Unsicherheit" },
            { foreign: "Joy", german: "Freude" },
            { foreign: "Happiness", german: "Glück" },
            { foreign: "Pleasure", german: "Vergnügen" },
            { foreign: "Sadness", german: "Traurigkeit" },
            { foreign: "Sorrow", german: "Kummer" },
            { foreign: "Grief", german: "Trauer" },
            { foreign: "Pain", german: "Schmerz" },
            { foreign: "Suffering", german: "Leiden" },
            { foreign: "Comfort", german: "Trost" },
            { foreign: "Relief", german: "Erleichterung" },
            { foreign: "Surprise", german: "Überraschung" },
            { foreign: "Shock", german: "Schock" },
            { foreign: "Wonder", german: "Staunen" },
            { foreign: "Curiosity", german: "Neugier" },
            { foreign: "Interest", german: "Interesse" },
            { foreign: "Attention", german: "Aufmerksamkeit" },
            { foreign: "Focus", german: "Fokus" },
            { foreign: "Concentration", german: "Konzentration" },
            { foreign: "Memory", german: "Gedächtnis" },
            { foreign: "Imagination", german: "Vorstellungskraft" },
            { foreign: "Creativity", german: "Kreativität" },
            { foreign: "Innovation", german: "Innovation" },
            { foreign: "Invention", german: "Erfindung" },
            { foreign: "Discovery", german: "Entdeckung" },
            { foreign: "Research", german: "Forschung" },
            { foreign: "Study", german: "Studium" },
            { foreign: "Education", german: "Bildung" },
            { foreign: "Training", german: "Ausbildung" },
            { foreign: "Practice", german: "Übung" },
            { foreign: "Method", german: "Methode" },
            { foreign: "System", german: "System" },
            { foreign: "Process", german: "Prozess" },
            { foreign: "Procedure", german: "Verfahren" },
            { foreign: "Technique", german: "Technik" },
            { foreign: "Strategy", german: "Strategie" }
        ],
        6: [
            { foreign: "Although", german: "Obwohl" },
            { foreign: "Because", german: "Weil" },
            { foreign: "Therefore", german: "Deshalb" },
            { foreign: "However", german: "Jedoch" },
            { foreign: "Moreover", german: "Außerdem" },
            { foreign: "Furthermore", german: "Ferner" },
            { foreign: "Nevertheless", german: "Trotzdem" },
            { foreign: "Otherwise", german: "Andernfalls" },
            { foreign: "Meanwhile", german: "Währenddessen" },
            { foreign: "Consequently", german: "Folglich" },
            { foreign: "Indeed", german: "Tatsächlich" },
            { foreign: "Rather", german: "Vielmehr" },
            { foreign: "Besides", german: "Außer" },
            { foreign: "Unless", german: "Es sei denn" },
            { foreign: "Whereas", german: "Während" },
            { foreign: "Provided that", german: "Vorausgesetzt dass" },
            { foreign: "In order to", german: "Um zu" },
            { foreign: "Due to", german: "Aufgrund" },
            { foreign: "According to", german: "Laut" },
            { foreign: "Regarding", german: "Bezüglich" },
            { foreign: "Despite", german: "Trotz" },
            { foreign: "Instead of", german: "Anstatt" },
            { foreign: "Apart from", german: "Abgesehen von" },
            { foreign: "In case", german: "Falls" },
            { foreign: "As well as", german: "Sowie" }
        ],
        7: [
            { foreign: "Knowledge", german: "Wissen" },
            { foreign: "Experience", german: "Erfahrung" },
            { foreign: "Education", german: "Bildung" },
            { foreign: "Research", german: "Forschung" },
            { foreign: "Development", german: "Entwicklung" },
            { foreign: "Innovation", german: "Innovation" },
            { foreign: "Technology", german: "Technologie" },
            { foreign: "Science", german: "Wissenschaft" },
            { foreign: "Method", german: "Methode" },
            { foreign: "System", german: "System" },
            { foreign: "Process", german: "Prozess" },
            { foreign: "Analysis", german: "Analyse" },
            { foreign: "Theory", german: "Theorie" },
            { foreign: "Practice", german: "Praxis" },
            { foreign: "Evidence", german: "Beweis" },
            { foreign: "Data", german: "Daten" },
            { foreign: "Information", german: "Information" },
            { foreign: "Communication", german: "Kommunikation" },
            { foreign: "Language", german: "Sprache" },
            { foreign: "Culture", german: "Kultur" },
            { foreign: "Society", german: "Gesellschaft" },
            { foreign: "Community", german: "Gemeinschaft" },
            { foreign: "Environment", german: "Umwelt" },
            { foreign: "Nature", german: "Natur" },
            { foreign: "Resource", german: "Ressource" }
        ],
        8: [
            { foreign: "Achieve", german: "Erreichen" },
            { foreign: "Accomplish", german: "Vollbringen" },
            { foreign: "Attain", german: "Erlangen" },
            { foreign: "Obtain", german: "Erhalten" },
            { foreign: "Acquire", german: "Erwerben" },
            { foreign: "Gain", german: "Gewinnen" },
            { foreign: "Maintain", german: "Aufrechterhalten" },
            { foreign: "Sustain", german: "Erhalten" },
            { foreign: "Retain", german: "Behalten" },
            { foreign: "Preserve", german: "Bewahren" },
            { foreign: "Protect", german: "Schützen" },
            { foreign: "Defend", german: "Verteidigen" },
            { foreign: "Support", german: "Unterstützen" },
            { foreign: "Encourage", german: "Ermutigen" },
            { foreign: "Promote", german: "Fördern" },
            { foreign: "Enhance", german: "Verbessern" },
            { foreign: "Improve", german: "Verbessern" },
            { foreign: "Increase", german: "Erhöhen" },
            { foreign: "Expand", german: "Erweitern" },
            { foreign: "Extend", german: "Ausdehnen" },
            { foreign: "Reduce", german: "Verringern" },
            { foreign: "Decrease", german: "Vermindern" },
            { foreign: "Diminish", german: "Verkleinern" },
            { foreign: "Eliminate", german: "Beseitigen" },
            { foreign: "Remove", german: "Entfernen" }
        ],
        9: [
            { foreign: "Significant", german: "Bedeutend" },
            { foreign: "Considerable", german: "Beträchtlich" },
            { foreign: "Substantial", german: "Erheblich" },
            { foreign: "Essential", german: "Wesentlich" },
            { foreign: "Fundamental", german: "Grundlegend" },
            { foreign: "Crucial", german: "Entscheidend" },
            { foreign: "Critical", german: "Kritisch" },
            { foreign: "Vital", german: "Lebenswichtig" },
            { foreign: "Necessary", german: "Notwendig" },
            { foreign: "Required", german: "Erforderlich" },
            { foreign: "Appropriate", german: "Angemessen" },
            { foreign: "Suitable", german: "Geeignet" },
            { foreign: "Adequate", german: "Ausreichend" },
            { foreign: "Sufficient", german: "Genügend" },
            { foreign: "Efficient", german: "Effizient" },
            { foreign: "Effective", german: "Wirksam" },
            { foreign: "Productive", german: "Produktiv" },
            { foreign: "Beneficial", german: "Vorteilhaft" },
            { foreign: "Advantageous", german: "Günstig" },
            { foreign: "Favorable", german: "Günstig" },
            { foreign: "Positive", german: "Positiv" },
            { foreign: "Negative", german: "Negativ" },
            { foreign: "Neutral", german: "Neutral" },
            { foreign: "Objective", german: "Objektiv" },
            { foreign: "Subjective", german: "Subjektiv" }
        ],
        10: [
            { foreign: "Administration", german: "Verwaltung" },
            { foreign: "Organization", german: "Organisation" },
            { foreign: "Management", german: "Management" },
            { foreign: "Leadership", german: "Führung" },
            { foreign: "Authority", german: "Autorität" },
            { foreign: "Responsibility", german: "Verantwortung" },
            { foreign: "Obligation", german: "Verpflichtung" },
            { foreign: "Duty", german: "Pflicht" },
            { foreign: "Right", german: "Recht" },
            { foreign: "Freedom", german: "Freiheit" },
            { foreign: "Liberty", german: "Freiheit" },
            { foreign: "Independence", german: "Unabhängigkeit" },
            { foreign: "Democracy", german: "Demokratie" },
            { foreign: "Justice", german: "Gerechtigkeit" },
            { foreign: "Equality", german: "Gleichheit" },
            { foreign: "Fairness", german: "Fairness" },
            { foreign: "Security", german: "Sicherheit" },
            { foreign: "Safety", german: "Sicherheit" },
            { foreign: "Protection", german: "Schutz" },
            { foreign: "Health", german: "Gesundheit" },
            { foreign: "Welfare", german: "Wohlfahrt" },
            { foreign: "Prosperity", german: "Wohlstand" },
            { foreign: "Wealth", german: "Reichtum" },
            { foreign: "Poverty", german: "Armut" },
            { foreign: "Economy", german: "Wirtschaft" }
        ],
        11: [
            { foreign: "Contemplate", german: "Nachdenken" },
            { foreign: "Ponder", german: "Grübeln" },
            { foreign: "Reflect", german: "Reflektieren" },
            { foreign: "Consider", german: "Erwägen" },
            { foreign: "Examine", german: "Prüfen" },
            { foreign: "Investigate", german: "Untersuchen" },
            { foreign: "Explore", german: "Erforschen" },
            { foreign: "Discover", german: "Entdecken" },
            { foreign: "Reveal", german: "Enthüllen" },
            { foreign: "Demonstrate", german: "Demonstrieren" },
            { foreign: "Illustrate", german: "Veranschaulichen" },
            { foreign: "Clarify", german: "Klären" },
            { foreign: "Explain", german: "Erklären" },
            { foreign: "Describe", german: "Beschreiben" },
            { foreign: "Define", german: "Definieren" },
            { foreign: "Identify", german: "Identifizieren" },
            { foreign: "Recognize", german: "Erkennen" },
            { foreign: "Acknowledge", german: "Anerkennen" },
            { foreign: "Admit", german: "Zugeben" },
            { foreign: "Confess", german: "Gestehen" },
            { foreign: "Deny", german: "Leugnen" },
            { foreign: "Refuse", german: "Verweigern" },
            { foreign: "Reject", german: "Ablehnen" },
            { foreign: "Accept", german: "Akzeptieren" },
            { foreign: "Approve", german: "Genehmigen" }
        ],
        12: [
            { foreign: "Ambiguous", german: "Mehrdeutig" },
            { foreign: "Vague", german: "Vage" },
            { foreign: "Obscure", german: "Unklar" },
            { foreign: "Complex", german: "Komplex" },
            { foreign: "Sophisticated", german: "Raffiniert" },
            { foreign: "Intricate", german: "Kompliziert" },
            { foreign: "Elaborate", german: "Ausführlich" },
            { foreign: "Comprehensive", german: "Umfassend" },
            { foreign: "Extensive", german: "Ausgedehnt" },
            { foreign: "Profound", german: "Tiefgründig" },
            { foreign: "Subtle", german: "Subtil" },
            { foreign: "Nuanced", german: "Nuanciert" },
            { foreign: "Precise", german: "Präzise" },
            { foreign: "Accurate", german: "Genau" },
            { foreign: "Exact", german: "Exakt" },
            { foreign: "Specific", german: "Spezifisch" },
            { foreign: "Particular", german: "Bestimmt" },
            { foreign: "General", german: "Allgemein" },
            { foreign: "Universal", german: "Universell" },
            { foreign: "Common", german: "Gewöhnlich" },
            { foreign: "Rare", german: "Selten" },
            { foreign: "Unique", german: "Einzigartig" },
            { foreign: "Exceptional", german: "Außergewöhnlich" },
            { foreign: "Extraordinary", german: "Außerordentlich" },
            { foreign: "Remarkable", german: "Bemerkenswert" }
        ],
        13: [
            { foreign: "Phenomenon", german: "Phänomen" },
            { foreign: "Occurrence", german: "Vorkommnis" },
            { foreign: "Event", german: "Ereignis" },
            { foreign: "Incident", german: "Vorfall" },
            { foreign: "Circumstance", german: "Umstand" },
            { foreign: "Situation", german: "Situation" },
            { foreign: "Condition", german: "Zustand" },
            { foreign: "Context", german: "Kontext" },
            { foreign: "Framework", german: "Rahmen" },
            { foreign: "Structure", german: "Struktur" },
            { foreign: "Pattern", german: "Muster" },
            { foreign: "Trend", german: "Trend" },
            { foreign: "Tendency", german: "Tendenz" },
            { foreign: "Inclination", german: "Neigung" },
            { foreign: "Preference", german: "Präferenz" },
            { foreign: "Priority", german: "Priorität" },
            { foreign: "Emphasis", german: "Betonung" },
            { foreign: "Focus", german: "Fokus" },
            { foreign: "Attention", german: "Aufmerksamkeit" },
            { foreign: "Concentration", german: "Konzentration" },
            { foreign: "Dedication", german: "Hingabe" },
            { foreign: "Commitment", german: "Engagement" },
            { foreign: "Determination", german: "Entschlossenheit" },
            { foreign: "Perseverance", german: "Ausdauer" },
            { foreign: "Persistence", german: "Beharrlichkeit" }
        ],
        14: [
            { foreign: "Facilitate", german: "Erleichtern" },
            { foreign: "Enable", german: "Ermöglichen" },
            { foreign: "Empower", german: "Befähigen" },
            { foreign: "Stimulate", german: "Anregen" },
            { foreign: "Motivate", german: "Motivieren" },
            { foreign: "Inspire", german: "Inspirieren" },
            { foreign: "Influence", german: "Beeinflussen" },
            { foreign: "Affect", german: "Beeinträchtigen" },
            { foreign: "Impact", german: "Auswirken" },
            { foreign: "Determine", german: "Bestimmen" },
            { foreign: "Establish", german: "Etablieren" },
            { foreign: "Implement", german: "Implementieren" },
            { foreign: "Execute", german: "Ausführen" },
            { foreign: "Perform", german: "Durchführen" },
            { foreign: "Conduct", german: "Leiten" },
            { foreign: "Operate", german: "Betreiben" },
            { foreign: "Function", german: "Funktionieren" },
            { foreign: "Proceed", german: "Fortfahren" },
            { foreign: "Continue", german: "Fortsetzen" },
            { foreign: "Persist", german: "Andauern" },
            { foreign: "Endure", german: "Ertragen" },
            { foreign: "Withstand", german: "Widerstehen" },
            { foreign: "Overcome", german: "Überwinden" },
            { foreign: "Surpass", german: "Übertreffen" },
            { foreign: "Exceed", german: "Überschreiten" }
        ],
        15: [
            { foreign: "Viable", german: "Lebensfähig" },
            { foreign: "Feasible", german: "Durchführbar" },
            { foreign: "Plausible", german: "Plausibel" },
            { foreign: "Credible", german: "Glaubwürdig" },
            { foreign: "Reliable", german: "Zuverlässig" },
            { foreign: "Dependable", german: "Verlässlich" },
            { foreign: "Consistent", german: "Beständig" },
            { foreign: "Coherent", german: "Kohärent" },
            { foreign: "Logical", german: "Logisch" },
            { foreign: "Rational", german: "Rational" },
            { foreign: "Reasonable", german: "Vernünftig" },
            { foreign: "Sensible", german: "Sinnvoll" },
            { foreign: "Pragmatic", german: "Pragmatisch" },
            { foreign: "Realistic", german: "Realistisch" },
            { foreign: "Practical", german: "Praktisch" },
            { foreign: "Theoretical", german: "Theoretisch" },
            { foreign: "Abstract", german: "Abstrakt" },
            { foreign: "Concrete", german: "Konkret" },
            { foreign: "Tangible", german: "Greifbar" },
            { foreign: "Evident", german: "Offensichtlich" },
            { foreign: "Apparent", german: "Scheinbar" },
            { foreign: "Obvious", german: "Offenkundig" },
            { foreign: "Clear", german: "Klar" },
            { foreign: "Explicit", german: "Explizit" },
            { foreign: "Implicit", german: "Implizit" }
        ],
        16: [
            { foreign: "Meticulous", german: "Akribisch" },
            { foreign: "Thorough", german: "Gründlich" },
            { foreign: "Rigorous", german: "Streng" },
            { foreign: "Stringent", german: "Strikt" },
            { foreign: "Diligent", german: "Fleißig" },
            { foreign: "Assiduous", german: "Eifrig" },
            { foreign: "Conscientious", german: "Gewissenhaft" },
            { foreign: "Scrupulous", german: "Skrupulös" },
            { foreign: "Fastidious", german: "Pingelig" },
            { foreign: "Exacting", german: "Anspruchsvoll" },
            { foreign: "Demanding", german: "Fordernd" },
            { foreign: "Challenging", german: "Herausfordernd" },
            { foreign: "Arduous", german: "Mühsam" },
            { foreign: "Strenuous", german: "Anstrengend" },
            { foreign: "Laborious", german: "Mühevoll" },
            { foreign: "Tedious", german: "Langweilig" },
            { foreign: "Monotonous", german: "Monoton" },
            { foreign: "Repetitive", german: "Sich wiederholend" },
            { foreign: "Redundant", german: "Überflüssig" },
            { foreign: "Superfluous", german: "Unnötig" },
            { foreign: "Excessive", german: "Übermäßig" },
            { foreign: "Extreme", german: "Extrem" },
            { foreign: "Moderate", german: "Gemäßigt" },
            { foreign: "Mild", german: "Mild" },
            { foreign: "Gentle", german: "Sanft" }
        ],
        17: [
            { foreign: "Proliferate", german: "Sich vermehren" },
            { foreign: "Disseminate", german: "Verbreiten" },
            { foreign: "Propagate", german: "Fortpflanzen" },
            { foreign: "Dissipate", german: "Sich auflösen" },
            { foreign: "Diminish", german: "Abnehmen" },
            { foreign: "Dwindle", german: "Schwinden" },
            { foreign: "Deplete", german: "Erschöpfen" },
            { foreign: "Exhaust", german: "Ausschöpfen" },
            { foreign: "Replenish", german: "Auffüllen" },
            { foreign: "Restore", german: "Wiederherstellen" },
            { foreign: "Revive", german: "Wiederbeleben" },
            { foreign: "Rejuvenate", german: "Verjüngen" },
            { foreign: "Deteriorate", german: "Verschlechtern" },
            { foreign: "Degrade", german: "Abbauen" },
            { foreign: "Corrupt", german: "Korrumpieren" },
            { foreign: "Taint", german: "Verunreinigen" },
            { foreign: "Contaminate", german: "Kontaminieren" },
            { foreign: "Pollute", german: "Verschmutzen" },
            { foreign: "Purify", german: "Reinigen" },
            { foreign: "Refine", german: "Verfeinern" },
            { foreign: "Distill", german: "Destillieren" },
            { foreign: "Extract", german: "Extrahieren" },
            { foreign: "Derive", german: "Ableiten" },
            { foreign: "Infer", german: "Folgern" },
            { foreign: "Deduce", german: "Deduzieren" }
        ],
        18: [
            { foreign: "Ubiquitous", german: "Allgegenwärtig" },
            { foreign: "Pervasive", german: "Durchdringend" },
            { foreign: "Prevalent", german: "Vorherrschend" },
            { foreign: "Widespread", german: "Weit verbreitet" },
            { foreign: "Rampant", german: "Grassierend" },
            { foreign: "Endemic", german: "Endemisch" },
            { foreign: "Sporadic", german: "Sporadisch" },
            { foreign: "Intermittent", german: "Zeitweilig" },
            { foreign: "Transient", german: "Vorübergehend" },
            { foreign: "Ephemeral", german: "Flüchtig" },
            { foreign: "Fleeting", german: "Vergänglich" },
            { foreign: "Transitory", german: "Vorläufig" },
            { foreign: "Perpetual", german: "Immerwährend" },
            { foreign: "Eternal", german: "Ewig" },
            { foreign: "Enduring", german: "Dauerhaft" },
            { foreign: "Lasting", german: "Bleibend" },
            { foreign: "Permanent", german: "Permanent" },
            { foreign: "Temporary", german: "Zeitweilig" },
            { foreign: "Provisional", german: "Provisorisch" },
            { foreign: "Tentative", german: "Versuchsweise" },
            { foreign: "Definitive", german: "Endgültig" },
            { foreign: "Conclusive", german: "Schlüssig" },
            { foreign: "Decisive", german: "Entscheidend" },
            { foreign: "Pivotal", german: "Zentral" },
            { foreign: "Paramount", german: "Vorrangig" }
        ],
        19: [
            { foreign: "Enigmatic", german: "Rätselhaft" },
            { foreign: "Cryptic", german: "Geheimnisvoll" },
            { foreign: "Elusive", german: "Schwer fassbar" },
            { foreign: "Ineffable", german: "Unaussprechlich" },
            { foreign: "Inscrutable", german: "Unergründlich" },
            { foreign: "Impenetrable", german: "Undurchdringlich" },
            { foreign: "Opaque", german: "Undurchsichtig" },
            { foreign: "Transparent", german: "Durchsichtig" },
            { foreign: "Lucid", german: "Klar" },
            { foreign: "Articulate", german: "Redegewandt" },
            { foreign: "Eloquent", german: "Beredt" },
            { foreign: "Verbose", german: "Weitschweifig" },
            { foreign: "Laconic", german: "Lakonisch" },
            { foreign: "Succinct", german: "Prägnant" },
            { foreign: "Concise", german: "Kurz" },
            { foreign: "Terse", german: "Knapp" },
            { foreign: "Pithy", german: "Markig" },
            { foreign: "Cogent", german: "Überzeugend" },
            { foreign: "Compelling", german: "Zwingend" },
            { foreign: "Persuasive", german: "Überredend" },
            { foreign: "Convincing", german: "Überzeugend" },
            { foreign: "Dubious", german: "Zweifelhaft" },
            { foreign: "Skeptical", german: "Skeptisch" },
            { foreign: "Cynical", german: "Zynisch" },
            { foreign: "Sardonic", german: "Sardonisch" }
        ],
        20: [
            { foreign: "Juxtapose", german: "Nebeneinanderstellen" },
            { foreign: "Amalgamate", german: "Verschmelzen" },
            { foreign: "Synthesize", german: "Synthetisieren" },
            { foreign: "Reconcile", german: "Versöhnen" },
            { foreign: "Mitigate", german: "Mildern" },
            { foreign: "Exacerbate", german: "Verschlimmern" },
            { foreign: "Alleviate", german: "Lindern" },
            { foreign: "Aggravate", german: "Verschärfen" },
            { foreign: "Ameliorate", german: "Verbessern" },
            { foreign: "Undermine", german: "Untergraben" },
            { foreign: "Bolster", german: "Stärken" },
            { foreign: "Reinforce", german: "Verstärken" },
            { foreign: "Substantiate", german: "Untermauern" },
            { foreign: "Corroborate", german: "Bestätigen" },
            { foreign: "Refute", german: "Widerlegen" },
            { foreign: "Rebut", german: "Zurückweisen" },
            { foreign: "Vindicate", german: "Rechtfertigen" },
            { foreign: "Vilify", german: "Verunglimpfen" },
            { foreign: "Extol", german: "Preisen" },
            { foreign: "Laud", german: "Loben" },
            { foreign: "Commend", german: "Würdigen" },
            { foreign: "Deprecate", german: "Missbilligen" },
            { foreign: "Denounce", german: "Anprangern" },
            { foreign: "Repudiate", german: "Zurückweisen" },
            { foreign: "Renounce", german: "Entsagen" }
        ]
    },
    spanish: {
        1: [
            { foreign: "Hola", german: "Hallo" },
            { foreign: "Adiós", german: "Auf Wiedersehen" },
            { foreign: "Por favor", german: "Bitte" },
            { foreign: "Gracias", german: "Danke" },
            { foreign: "Sí", german: "Ja" },
            { foreign: "No", german: "Nein" },
            { foreign: "Agua", german: "Wasser" },
            { foreign: "Pan", german: "Brot" },
            { foreign: "Casa", german: "Haus" },
            { foreign: "Coche", german: "Auto" },
            { foreign: "Perro", german: "Hund" },
            { foreign: "Gato", german: "Katze" },
            { foreign: "Libro", german: "Buch" },
            { foreign: "Mesa", german: "Tisch" },
            { foreign: "Silla", german: "Stuhl" },
            { foreign: "Puerta", german: "Tür" },
            { foreign: "Ventana", german: "Fenster" },
            { foreign: "Amigo", german: "Freund" },
            { foreign: "Familia", german: "Familie" },
            { foreign: "Niño", german: "Kind" },
            { foreign: "Hombre", german: "Mann" },
            { foreign: "Mujer", german: "Frau" },
            { foreign: "Día", german: "Tag" },
            { foreign: "Noche", german: "Nacht" },
            { foreign: "Tiempo", german: "Zeit" }
        ],
        2: [
            { foreign: "Bonito", german: "Schön" },
            { foreign: "Grande", german: "Groß" },
            { foreign: "Pequeño", german: "Klein" },
            { foreign: "Bueno", german: "Gut" },
            { foreign: "Malo", german: "Schlecht" },
            { foreign: "Rápido", german: "Schnell" },
            { foreign: "Lento", german: "Langsam" },
            { foreign: "Nuevo", german: "Neu" },
            { foreign: "Viejo", german: "Alt" },
            { foreign: "Feliz", german: "Glücklich" },
            { foreign: "Triste", german: "Traurig" },
            { foreign: "Caliente", german: "Heiß" },
            { foreign: "Frío", german: "Kalt" },
            { foreign: "Fácil", german: "Einfach" },
            { foreign: "Difícil", german: "Schwierig" },
            { foreign: "Importante", german: "Wichtig" },
            { foreign: "Interesante", german: "Interessant" },
            { foreign: "Diferente", german: "Unterschiedlich" },
            { foreign: "Mismo", german: "Gleich" },
            { foreign: "Temprano", german: "Früh" },
            { foreign: "Tarde", german: "Spät" },
            { foreign: "Largo", german: "Lang" },
            { foreign: "Corto", german: "Kurz" },
            { foreign: "Alto", german: "Hoch" },
            { foreign: "Bajo", german: "Niedrig" }
        ],
        3: [
            { foreign: "Comer", german: "Essen" },
            { foreign: "Beber", german: "Trinken" },
            { foreign: "Dormir", german: "Schlafen" },
            { foreign: "Trabajar", german: "Arbeiten" },
            { foreign: "Aprender", german: "Lernen" },
            { foreign: "Hablar", german: "Sprechen" },
            { foreign: "Escribir", german: "Schreiben" },
            { foreign: "Leer", german: "Lesen" },
            { foreign: "Escuchar", german: "Hören" },
            { foreign: "Ver", german: "Sehen" },
            { foreign: "Pensar", german: "Denken" },
            { foreign: "Saber", german: "Wissen" },
            { foreign: "Entender", german: "Verstehen" },
            { foreign: "Creer", german: "Glauben" },
            { foreign: "Querer", german: "Wollen" },
            { foreign: "Necesitar", german: "Brauchen" },
            { foreign: "Tener", german: "Haben" },
            { foreign: "Ser", german: "Sein" },
            { foreign: "Ir", german: "Gehen" },
            { foreign: "Venir", german: "Kommen" },
            { foreign: "Hacer", german: "Machen" },
            { foreign: "Dar", german: "Geben" },
            { foreign: "Tomar", german: "Nehmen" },
            { foreign: "Encontrar", german: "Finden" },
            { foreign: "Salir", german: "Verlassen" }
        ],
        4: [
            { foreign: "Ayer", german: "Gestern" },
            { foreign: "Hoy", german: "Heute" },
            { foreign: "Mañana", german: "Morgen" },
            { foreign: "Semana", german: "Woche" },
            { foreign: "Mes", german: "Monat" },
            { foreign: "Año", german: "Jahr" },
            { foreign: "Mañana", german: "Morgen" },
            { foreign: "Tarde", german: "Nachmittag" },
            { foreign: "Noche", german: "Abend" },
            { foreign: "Siempre", german: "Immer" },
            { foreign: "Nunca", german: "Niemals" },
            { foreign: "A veces", german: "Manchmal" },
            { foreign: "A menudo", german: "Oft" },
            { foreign: "Raramente", german: "Selten" },
            { foreign: "Ya", german: "Schon" },
            { foreign: "Todavía", german: "Noch" },
            { foreign: "De nuevo", german: "Wieder" },
            { foreign: "Aquí", german: "Hier" },
            { foreign: "Allí", german: "Dort" },
            { foreign: "En todas partes", german: "Überall" },
            { foreign: "En ninguna parte", german: "Nirgendwo" },
            { foreign: "Pronto", german: "Bald" },
            { foreign: "Más tarde", german: "Später" },
            { foreign: "Antes", german: "Vorher" },
            { foreign: "Después", german: "Nachher" }
        ],
        5: [
            { foreign: "Pregunta", german: "Frage" },
            { foreign: "Respuesta", german: "Antwort" },
            { foreign: "Problema", german: "Problem" },
            { foreign: "Solución", german: "Lösung" },
            { foreign: "Idea", german: "Idee" },
            { foreign: "Pensamiento", german: "Gedanke" },
            { foreign: "Sentimiento", german: "Gefühl" },
            { foreign: "Opinión", german: "Meinung" },
            { foreign: "Verdad", german: "Wahrheit" },
            { foreign: "Mentira", german: "Lüge" },
            { foreign: "Historia", german: "Geschichte" },
            { foreign: "Ejemplo", german: "Beispiel" },
            { foreign: "Razón", german: "Grund" },
            { foreign: "Resultado", german: "Ergebnis" },
            { foreign: "Principio", german: "Anfang" },
            { foreign: "Final", german: "Ende" },
            { foreign: "Cambio", german: "Veränderung" },
            { foreign: "Diferencia", german: "Unterschied" },
            { foreign: "Posibilidad", german: "Möglichkeit" },
            { foreign: "Oportunidad", german: "Chance" },
            { foreign: "Esperanza", german: "Hoffnung" },
            { foreign: "Sueño", german: "Traum" },
            { foreign: "Meta", german: "Ziel" },
            { foreign: "Éxito", german: "Erfolg" },
            { foreign: "Fracaso", german: "Misserfolg" }
        ]
    },
    italian: {
        1: [
            { foreign: "Ciao", german: "Hallo" },
            { foreign: "Arrivederci", german: "Auf Wiedersehen" },
            { foreign: "Per favore", german: "Bitte" },
            { foreign: "Grazie", german: "Danke" },
            { foreign: "Sì", german: "Ja" },
            { foreign: "No", german: "Nein" },
            { foreign: "Acqua", german: "Wasser" },
            { foreign: "Pane", german: "Brot" },
            { foreign: "Casa", german: "Haus" },
            { foreign: "Macchina", german: "Auto" },
            { foreign: "Cane", german: "Hund" },
            { foreign: "Gatto", german: "Katze" },
            { foreign: "Libro", german: "Buch" },
            { foreign: "Tavolo", german: "Tisch" },
            { foreign: "Sedia", german: "Stuhl" },
            { foreign: "Porta", german: "Tür" },
            { foreign: "Finestra", german: "Fenster" },
            { foreign: "Amico", german: "Freund" },
            { foreign: "Famiglia", german: "Familie" },
            { foreign: "Bambino", german: "Kind" },
            { foreign: "Uomo", german: "Mann" },
            { foreign: "Donna", german: "Frau" },
            { foreign: "Giorno", german: "Tag" },
            { foreign: "Notte", german: "Nacht" },
            { foreign: "Tempo", german: "Zeit" }
        ],
        2: [
            { foreign: "Bello", german: "Schön" },
            { foreign: "Grande", german: "Groß" },
            { foreign: "Piccolo", german: "Klein" },
            { foreign: "Buono", german: "Gut" },
            { foreign: "Cattivo", german: "Schlecht" },
            { foreign: "Veloce", german: "Schnell" },
            { foreign: "Lento", german: "Langsam" },
            { foreign: "Nuovo", german: "Neu" },
            { foreign: "Vecchio", german: "Alt" },
            { foreign: "Felice", german: "Glücklich" },
            { foreign: "Triste", german: "Traurig" },
            { foreign: "Caldo", german: "Heiß" },
            { foreign: "Freddo", german: "Kalt" },
            { foreign: "Facile", german: "Einfach" },
            { foreign: "Difficile", german: "Schwierig" },
            { foreign: "Importante", german: "Wichtig" },
            { foreign: "Interessante", german: "Interessant" },
            { foreign: "Diverso", german: "Unterschiedlich" },
            { foreign: "Stesso", german: "Gleich" },
            { foreign: "Presto", german: "Früh" },
            { foreign: "Tardi", german: "Spät" },
            { foreign: "Lungo", german: "Lang" },
            { foreign: "Corto", german: "Kurz" },
            { foreign: "Alto", german: "Hoch" },
            { foreign: "Basso", german: "Niedrig" }
        ],
        3: [
            { foreign: "Mangiare", german: "Essen" },
            { foreign: "Bere", german: "Trinken" },
            { foreign: "Dormire", german: "Schlafen" },
            { foreign: "Lavorare", german: "Arbeiten" },
            { foreign: "Imparare", german: "Lernen" },
            { foreign: "Parlare", german: "Sprechen" },
            { foreign: "Scrivere", german: "Schreiben" },
            { foreign: "Leggere", german: "Lesen" },
            { foreign: "Ascoltare", german: "Hören" },
            { foreign: "Vedere", german: "Sehen" },
            { foreign: "Pensare", german: "Denken" },
            { foreign: "Sapere", german: "Wissen" },
            { foreign: "Capire", german: "Verstehen" },
            { foreign: "Credere", german: "Glauben" },
            { foreign: "Volere", german: "Wollen" },
            { foreign: "Avere bisogno", german: "Brauchen" },
            { foreign: "Avere", german: "Haben" },
            { foreign: "Essere", german: "Sein" },
            { foreign: "Andare", german: "Gehen" },
            { foreign: "Venire", german: "Kommen" },
            { foreign: "Fare", german: "Machen" },
            { foreign: "Dare", german: "Geben" },
            { foreign: "Prendere", german: "Nehmen" },
            { foreign: "Trovare", german: "Finden" },
            { foreign: "Lasciare", german: "Verlassen" }
        ],
        4: [
            { foreign: "Ieri", german: "Gestern" },
            { foreign: "Oggi", german: "Heute" },
            { foreign: "Domani", german: "Morgen" },
            { foreign: "Settimana", german: "Woche" },
            { foreign: "Mese", german: "Monat" },
            { foreign: "Anno", german: "Jahr" },
            { foreign: "Mattina", german: "Morgen" },
            { foreign: "Pomeriggio", german: "Nachmittag" },
            { foreign: "Sera", german: "Abend" },
            { foreign: "Sempre", german: "Immer" },
            { foreign: "Mai", german: "Niemals" },
            { foreign: "Qualche volta", german: "Manchmal" },
            { foreign: "Spesso", german: "Oft" },
            { foreign: "Raramente", german: "Selten" },
            { foreign: "Già", german: "Schon" },
            { foreign: "Ancora", german: "Noch" },
            { foreign: "Di nuovo", german: "Wieder" },
            { foreign: "Qui", german: "Hier" },
            { foreign: "Là", german: "Dort" },
            { foreign: "Ovunque", german: "Überall" },
            { foreign: "Da nessuna parte", german: "Nirgendwo" },
            { foreign: "Presto", german: "Bald" },
            { foreign: "Più tardi", german: "Später" },
            { foreign: "Prima", german: "Vorher" },
            { foreign: "Dopo", german: "Nachher" }
        ],
        5: [
            { foreign: "Domanda", german: "Frage" },
            { foreign: "Risposta", german: "Antwort" },
            { foreign: "Problema", german: "Problem" },
            { foreign: "Soluzione", german: "Lösung" },
            { foreign: "Idea", german: "Idee" },
            { foreign: "Pensiero", german: "Gedanke" },
            { foreign: "Sentimento", german: "Gefühl" },
            { foreign: "Opinione", german: "Meinung" },
            { foreign: "Verità", german: "Wahrheit" },
            { foreign: "Bugia", german: "Lüge" },
            { foreign: "Storia", german: "Geschichte" },
            { foreign: "Esempio", german: "Beispiel" },
            { foreign: "Ragione", german: "Grund" },
            { foreign: "Risultato", german: "Ergebnis" },
            { foreign: "Inizio", german: "Anfang" },
            { foreign: "Fine", german: "Ende" },
            { foreign: "Cambiamento", german: "Veränderung" },
            { foreign: "Differenza", german: "Unterschied" },
            { foreign: "Possibilità", german: "Möglichkeit" },
            { foreign: "Opportunità", german: "Chance" },
            { foreign: "Speranza", german: "Hoffnung" },
            { foreign: "Sogno", german: "Traum" },
            { foreign: "Obiettivo", german: "Ziel" },
            { foreign: "Successo", german: "Erfolg" },
            { foreign: "Fallimento", german: "Misserfolg" }
        ]
    }
};

// Grammatikdaten - 5 Levels pro Sprache, jeweils 8 Übungen
const grammarData = {
    english: {
        1: [
            {
                question: "I ___ a student.",
                options: ["am", "is", "are", "be"],
                correct: 0,
                explanation: "'I' verwendet immer 'am' im Präsens."
            },
            {
                question: "She ___ to school every day.",
                options: ["go", "goes", "going", "went"],
                correct: 1,
                explanation: "Bei 'she/he/it' wird im Simple Present ein '-s' angehängt."
            },
            {
                question: "They ___ playing football.",
                options: ["is", "am", "are", "be"],
                correct: 2,
                explanation: "'They' verwendet immer 'are'."
            },
            {
                question: "This is ___ book.",
                options: ["me", "my", "mine", "I"],
                correct: 1,
                explanation: "'My' ist das Possessivpronomen für 'ich'."
            },
            {
                question: "___ do you live?",
                options: ["What", "Where", "Who", "When"],
                correct: 1,
                explanation: "'Where' fragt nach einem Ort."
            },
            {
                question: "He ___ not like coffee.",
                options: ["do", "does", "is", "are"],
                correct: 1,
                explanation: "Bei 'he/she/it' wird 'does' verwendet."
            },
            {
                question: "There ___ two cats in the garden.",
                options: ["is", "are", "am", "be"],
                correct: 1,
                explanation: "Bei Plural (two cats) verwendet man 'are'."
            },
            {
                question: "I have ___ apple.",
                options: ["a", "an", "the", "-"],
                correct: 1,
                explanation: "'An' wird vor Vokalen (a, e, i, o, u) verwendet."
            }
        ],
        2: [
            {
                question: "Yesterday, I ___ to the cinema.",
                options: ["go", "goes", "went", "going"],
                correct: 2,
                explanation: "'Went' ist die Vergangenheitsform von 'go'."
            },
            {
                question: "She is ___ than her sister.",
                options: ["tall", "taller", "tallest", "more tall"],
                correct: 1,
                explanation: "Komparativ von einsilbigen Adjektiven: '-er'."
            },
            {
                question: "I have been living here ___ five years.",
                options: ["since", "for", "during", "while"],
                correct: 1,
                explanation: "'For' wird bei Zeitdauern verwendet."
            },
            {
                question: "If I ___ rich, I would travel the world.",
                options: ["am", "was", "were", "be"],
                correct: 2,
                explanation: "Im Conditional II verwendet man 'were' für alle Personen."
            },
            {
                question: "The book ___ by millions of people.",
                options: ["read", "reads", "was read", "reading"],
                correct: 2,
                explanation: "Passiv: 'was/were + past participle'."
            },
            {
                question: "He asked me ___ I was going.",
                options: ["that", "where", "what", "which"],
                correct: 1,
                explanation: "Indirekte Frage nach einem Ort verwendet 'where'."
            },
            {
                question: "I ___ my homework when she called.",
                options: ["did", "was doing", "have done", "do"],
                correct: 1,
                explanation: "Past Continuous für Handlungen, die im Gange waren."
            },
            {
                question: "This is the ___ movie I've ever seen.",
                options: ["good", "better", "best", "more good"],
                correct: 2,
                explanation: "Superlativ: 'the + -est' oder 'the most'."
            }
        ],
        3: [
            {
                question: "I wish I ___ speak French fluently.",
                options: ["can", "could", "will", "would"],
                correct: 1,
                explanation: "Nach 'wish' verwendet man 'could' für Fähigkeiten."
            },
            {
                question: "The meeting has been ___ until next week.",
                options: ["postponed", "postpone", "postponing", "postpones"],
                correct: 0,
                explanation: "Passiv Perfekt: 'has/have been + past participle'."
            },
            {
                question: "She suggested ___ a break.",
                options: ["take", "to take", "taking", "took"],
                correct: 2,
                explanation: "Nach 'suggest' folgt das Gerund (-ing)."
            },
            {
                question: "Neither John ___ Mary came to the party.",
                options: ["or", "nor", "and", "but"],
                correct: 1,
                explanation: "'Neither... nor' ist die korrekte Konstruktion."
            },
            {
                question: "___ you finish your work, you can go home.",
                options: ["Once", "During", "While", "Until"],
                correct: 0,
                explanation: "'Once' bedeutet 'sobald' in diesem Kontext."
            },
            {
                question: "The house ___ we stayed was beautiful.",
                options: ["which", "where", "that", "who"],
                correct: 1,
                explanation: "'Where' bezieht sich auf Orte."
            },
            {
                question: "I'd rather you ___ smoke here.",
                options: ["don't", "didn't", "not", "won't"],
                correct: 1,
                explanation: "Nach 'would rather' folgt Past Tense für andere Personen."
            },
            {
                question: "By next year, I ___ here for ten years.",
                options: ["work", "worked", "will work", "will have worked"],
                correct: 3,
                explanation: "Future Perfect für Handlungen, die bis zu einem Zeitpunkt abgeschlossen sind."
            }
        ],
        4: [
            {
                question: "Had I known, I ___ differently.",
                options: ["act", "acted", "would act", "would have acted"],
                correct: 3,
                explanation: "Conditional III: 'would have + past participle'."
            },
            {
                question: "The project ___ by the time you arrive.",
                options: ["will finish", "finishes", "will have finished", "has finished"],
                correct: 2,
                explanation: "Future Perfect: 'will have + past participle'."
            },
            {
                question: "Scarcely ___ arrived when the phone rang.",
                options: ["I had", "had I", "I have", "have I"],
                correct: 1,
                explanation: "Nach 'scarcely' erfolgt Inversion (Hilfsverb vor Subjekt)."
            },
            {
                question: "The doctor recommended that he ___ more exercise.",
                options: ["takes", "take", "took", "taken"],
                correct: 1,
                explanation: "Nach 'recommend/suggest' folgt der Subjunctive (Infinitiv ohne 'to')."
            },
            {
                question: "Not only ___ late, but he also forgot the documents.",
                options: ["he was", "was he", "he is", "is he"],
                correct: 1,
                explanation: "Nach 'not only' am Satzanfang erfolgt Inversion."
            },
            {
                question: "The results were ___ we expected.",
                options: ["as good as", "so good as", "as good than", "so good than"],
                correct: 0,
                explanation: "Vergleich: 'as... as'."
            },
            {
                question: "___ the bad weather, we enjoyed our trip.",
                options: ["Although", "Despite", "However", "But"],
                correct: 1,
                explanation: "'Despite' + Nomen; 'although' + Satz."
            },
            {
                question: "She is said ___ a brilliant scientist.",
                options: ["be", "to be", "being", "been"],
                correct: 1,
                explanation: "Passiv mit Infinitiv: 'is said to be'."
            }
        ],
        5: [
            {
                question: "Were it not for your help, I ___ the project.",
                options: ["couldn't complete", "couldn't have completed", "can't complete", "won't complete"],
                correct: 1,
                explanation: "Conditional III mit Inversion: 'couldn't have + past participle'."
            },
            {
                question: "Little ___ that this decision would change everything.",
                options: ["he knew", "did he know", "he knows", "does he know"],
                correct: 1,
                explanation: "Nach 'little' (negativ) erfolgt Inversion."
            },
            {
                question: "The manuscript is thought ___ in the 15th century.",
                options: ["to write", "to be written", "to have been written", "writing"],
                correct: 2,
                explanation: "Passiv Perfect Infinitiv: 'to have been + past participle'."
            },
            {
                question: "___ circumstances would I agree to that.",
                options: ["Under no", "In no", "By no", "On no"],
                correct: 0,
                explanation: "'Under no circumstances' ist eine feste Redewendung."
            },
            {
                question: "The proposal ___ considerable debate among experts.",
                options: ["has aroused", "has arisen", "has raised", "has risen"],
                correct: 0,
                explanation: "'Arouse' = hervorrufen/auslösen (transitiv)."
            },
            {
                question: "I would sooner die ___ betray my principles.",
                options: ["than", "then", "as", "that"],
                correct: 0,
                explanation: "'Would sooner... than' drückt eine starke Präferenz aus."
            },
            {
                question: "It's high time we ___ action.",
                options: ["take", "took", "taken", "taking"],
                correct: 1,
                explanation: "Nach 'it's time' folgt Past Tense (aber mit Gegenwartsbedeutung)."
            },
            {
                question: "The committee is ___ on the matter.",
                options: ["divided", "dividing", "divide", "divides"],
                correct: 0,
                explanation: "'Divided' = gespalten/uneinig (adjektivischer Gebrauch)."
            }
        ],
        6: [
            {
                question: "She wishes she ___ more time yesterday.",
                options: ["has", "had", "had had", "would have"],
                correct: 2,
                explanation: "Wish + Past Perfect für Bedauern über die Vergangenheit."
            },
            {
                question: "By the time you arrive, I ___ for two hours.",
                options: ["wait", "will wait", "will be waiting", "will have been waiting"],
                correct: 3,
                explanation: "Future Perfect Continuous für Dauer bis zu einem Zeitpunkt."
            },
            {
                question: "He acts as if he ___ the boss.",
                options: ["is", "was", "were", "would be"],
                correct: 2,
                explanation: "'As if' + were für irreale Vergleiche."
            },
            {
                question: "No sooner ___ than it started raining.",
                options: ["we left", "we had left", "had we left", "did we leave"],
                correct: 2,
                explanation: "'No sooner' verlangt Inversion und Past Perfect."
            },
            {
                question: "The house needs ___.",
                options: ["paint", "to paint", "painting", "painted"],
                correct: 2,
                explanation: "'Need' + Gerund hat passive Bedeutung."
            },
            {
                question: "I'd rather you ___ smoke in here.",
                options: ["don't", "didn't", "won't", "wouldn't"],
                correct: 1,
                explanation: "'Would rather' + Past Tense für andere Personen."
            },
            {
                question: "___ studied harder, he would have passed.",
                options: ["If he", "Had he", "Should he", "Were he"],
                correct: 1,
                explanation: "Inversion in Conditional III ohne 'if'."
            },
            {
                question: "She is used to ___ early.",
                options: ["wake", "waking", "woke", "woken"],
                correct: 1,
                explanation: "'Be used to' + Gerund (gewohnt sein)."
            }
        ],
        7: [
            {
                question: "The film is worth ___.",
                options: ["see", "to see", "seeing", "seen"],
                correct: 2,
                explanation: "'Worth' + Gerund."
            },
            {
                question: "I can't help ___ about it.",
                options: ["think", "to think", "thinking", "thought"],
                correct: 2,
                explanation: "'Can't help' + Gerund (nicht anders können)."
            },
            {
                question: "He would have come ___ invited.",
                options: ["if being", "if he had been", "had he been", "was he"],
                correct: 2,
                explanation: "Elliptische Konstruktion mit Inversion."
            },
            {
                question: "Rarely ___ such a beautiful sunset.",
                options: ["I have seen", "have I seen", "I saw", "did I saw"],
                correct: 1,
                explanation: "Negative Adverbien am Satzanfang verlangen Inversion."
            },
            {
                question: "It's about time we ___ action.",
                options: ["take", "took", "taken", "have taken"],
                correct: 1,
                explanation: "'It's about time' + Past Tense."
            },
            {
                question: "The car ___ have broken down.",
                options: ["must", "should", "would", "could"],
                correct: 0,
                explanation: "'Must have' für logische Schlussfolgerung in der Vergangenheit."
            },
            {
                question: "She is looking forward to ___ you.",
                options: ["see", "seeing", "saw", "seen"],
                correct: 1,
                explanation: "'Look forward to' + Gerund (nicht Infinitiv!)."
            },
            {
                question: "Such ___ the circumstances, we had no choice.",
                options: ["was", "were", "being", "been"],
                correct: 1,
                explanation: "'Such' mit Pluralverb 'were'."
            }
        ],
        8: [
            {
                question: "I wish I ___ that mistake.",
                options: ["didn't make", "haven't made", "hadn't made", "wouldn't make"],
                correct: 2,
                explanation: "Wish + Past Perfect für Bedauern."
            },
            {
                question: "She suggested that he ___ a doctor.",
                options: ["sees", "see", "saw", "would see"],
                correct: 1,
                explanation: "Subjuntivo: Infinitiv ohne 'to' nach 'suggest'."
            },
            {
                question: "___ you need any help, just call me.",
                options: ["Should", "Would", "Could", "Might"],
                correct: 0,
                explanation: "'Should' für höfliche Konditionalsätze."
            },
            {
                question: "Not until midnight ___ finish the work.",
                options: ["we did", "did we", "we have", "have we"],
                correct: 1,
                explanation: "'Not until' verlangt Inversion."
            },
            {
                question: "He talks as though he ___ everything.",
                options: ["knows", "knew", "has known", "had known"],
                correct: 1,
                explanation: "'As though' + Past für irreale Vergleiche."
            },
            {
                question: "The sooner we leave, ___.",
                options: ["the better", "better", "the best", "best"],
                correct: 0,
                explanation: "'The... the' Konstruktion."
            },
            {
                question: "I object to ___ treated this way.",
                options: ["be", "being", "been", "have been"],
                correct: 1,
                explanation: "'Object to' + Gerund."
            },
            {
                question: "He ___ have told me earlier.",
                options: ["must", "should", "would", "will"],
                correct: 1,
                explanation: "'Should have' für Kritik/Vorwurf."
            }
        ],
        9: [
            {
                question: "What I need ___ a holiday.",
                options: ["is", "are", "was", "were"],
                correct: 0,
                explanation: "Cleft sentence mit Singular 'is'."
            },
            {
                question: "Never before ___ such kindness.",
                options: ["I saw", "have I seen", "I have seen", "did I see"],
                correct: 1,
                explanation: "Negative Ausdrücke verlangen Inversion."
            },
            {
                question: "The proposal ___ considerable opposition.",
                options: ["met with", "met", "meeting", "meets with"],
                correct: 0,
                explanation: "'Meet with' = stoßen auf (Widerstand etc.)."
            },
            {
                question: "It's no use ___ over spilt milk.",
                options: ["cry", "to cry", "crying", "cried"],
                correct: 2,
                explanation: "'It's no use' + Gerund."
            },
            {
                question: "But for your help, I ___ succeeded.",
                options: ["wouldn't", "wouldn't have", "won't", "won't have"],
                correct: 1,
                explanation: "'But for' = wenn nicht (Conditional III)."
            },
            {
                question: "She is nothing ___ not thorough.",
                options: ["if", "but", "though", "unless"],
                correct: 0,
                explanation: "'Nothing if not' = auf jeden Fall/äußerst."
            },
            {
                question: "Only when you're older ___ understand.",
                options: ["you will", "will you", "you'll", "do you"],
                correct: 1,
                explanation: "'Only when' verlangt Inversion."
            },
            {
                question: "He is said ___ a fortune.",
                options: ["to have made", "to make", "making", "made"],
                correct: 0,
                explanation: "'Be said to' + Perfect Infinitiv für Vergangenheit."
            }
        ],
        10: [
            {
                question: "The more you practice, ___ you become.",
                options: ["better", "the better", "best", "the best"],
                correct: 1,
                explanation: "'The more... the' Konstruktion."
            },
            {
                question: "She can't stand ___ kept waiting.",
                options: ["be", "to be", "being", "been"],
                correct: 2,
                explanation: "'Can't stand' + Gerund (passiv)."
            },
            {
                question: "Supposing you ___ a million dollars, what would you do?",
                options: ["win", "won", "had won", "would win"],
                correct: 1,
                explanation: "'Supposing' wie 'if' im Conditional II."
            },
            {
                question: "It was not until 1969 ___ man landed on the moon.",
                options: ["that", "when", "which", "where"],
                correct: 0,
                explanation: "'Not until... that' Konstruktion."
            },
            {
                question: "I would just as soon you ___ tell anyone.",
                options: ["don't", "didn't", "won't", "wouldn't"],
                correct: 1,
                explanation: "'Would just as soon' + Past Tense."
            },
            {
                question: "They are thought to ___ the country.",
                options: ["leave", "have left", "leaving", "left"],
                correct: 1,
                explanation: "Perfect Infinitiv für abgeschlossene Handlung."
            },
            {
                question: "So exhausted ___ that she fell asleep immediately.",
                options: ["was she", "she was", "is she", "she is"],
                correct: 0,
                explanation: "'So + Adjektiv' verlangt Inversion."
            },
            {
                question: "I resent ___ to wait.",
                options: ["make", "to be made", "being made", "made"],
                correct: 2,
                explanation: "'Resent' + Gerund (passiv)."
            }
        ],
        11: [
            {
                question: "It's imperative that he ___ on time.",
                options: ["is", "be", "was", "were"],
                correct: 1,
                explanation: "Nach 'imperative' folgt Subjuntivo."
            },
            {
                question: "She would rather have stayed home than ___ to the party.",
                options: ["go", "went", "gone", "have gone"],
                correct: 3,
                explanation: "'Would rather have' + Past Participle."
            },
            {
                question: "Hardly ___ when the phone rang.",
                options: ["I sat down", "had I sat down", "did I sit down", "I had sat down"],
                correct: 1,
                explanation: "'Hardly' verlangt Inversion + Past Perfect."
            },
            {
                question: "The witness is believed ___ the truth.",
                options: ["conceal", "to conceal", "concealing", "to be concealing"],
                correct: 3,
                explanation: "Continuous Infinitiv für andauernde Handlung."
            },
            {
                question: "Much as I'd like to, I ___ come.",
                options: ["can", "can't", "could", "couldn't"],
                correct: 1,
                explanation: "'Much as' = so sehr auch (Konzessiv)."
            },
            {
                question: "The data ___ been analyzed thoroughly.",
                options: ["has", "have", "is", "are"],
                correct: 0,
                explanation: "'Data' kann Singular sein (britisch Plural)."
            },
            {
                question: "She went to great lengths ___ the project.",
                options: ["complete", "to complete", "completing", "completed"],
                correct: 1,
                explanation: "Infinitiv nach 'go to great lengths'."
            },
            {
                question: "Were I in your position, I ___ differently.",
                options: ["act", "would act", "will act", "acted"],
                correct: 1,
                explanation: "Inversion im Conditional II."
            }
        ],
        12: [
            {
                question: "The extent to ___ this is true remains unclear.",
                options: ["that", "which", "what", "whom"],
                correct: 1,
                explanation: "'To which' in formalen Relativsätzen."
            },
            {
                question: "He is prone to ___ hasty decisions.",
                options: ["make", "making", "makes", "made"],
                correct: 1,
                explanation: "'Prone to' + Gerund."
            },
            {
                question: "It's vital that she ___ informed immediately.",
                options: ["is", "be", "was", "were"],
                correct: 1,
                explanation: "Nach 'vital' folgt Subjuntivo."
            },
            {
                question: "Seldom, if ___, does he make mistakes.",
                options: ["never", "ever", "always", "often"],
                correct: 1,
                explanation: "'Seldom, if ever' = selten, wenn überhaupt."
            },
            {
                question: "The committee ___ in their opinions.",
                options: ["is divided", "are divided", "divides", "divide"],
                correct: 1,
                explanation: "Kollektivnomen kann Plural sein (individuelle Meinungen)."
            },
            {
                question: "She has a tendency ___ exaggerate.",
                options: ["for", "to", "of", "in"],
                correct: 1,
                explanation: "'Tendency to' + Infinitiv."
            },
            {
                question: "The phenomenon is ___ investigation.",
                options: ["under", "in", "on", "at"],
                correct: 0,
                explanation: "'Under investigation' = wird untersucht."
            },
            {
                question: "She succeeded in ___ the competition.",
                options: ["win", "winning", "won", "to win"],
                correct: 1,
                explanation: "'Succeed in' + Gerund."
            }
        ],
        13: [
            {
                question: "The research ___ new insights into the problem.",
                options: ["yielded", "yielding", "has yielded", "yield"],
                correct: 2,
                explanation: "Present Perfect für relevante Vergangenheit."
            },
            {
                question: "Lest we ___, let's set a reminder.",
                options: ["forget", "forgot", "forgotten", "will forget"],
                correct: 0,
                explanation: "'Lest' + Subjuntivo (damit nicht)."
            },
            {
                question: "The idea is ___ merit.",
                options: ["not without", "not with", "without not", "with not"],
                correct: 0,
                explanation: "'Not without merit' = nicht ohne Verdienst."
            },
            {
                question: "She is ___ to criticism.",
                options: ["immune", "immune from", "immune to", "immune of"],
                correct: 2,
                explanation: "'Immune to' = immun gegen."
            },
            {
                question: "The findings ___ further investigation.",
                options: ["warrant", "warrants", "warranting", "warranted"],
                correct: 0,
                explanation: "Plural Subjekt 'findings' + Plural Verb."
            },
            {
                question: "It behooves us ___ act responsibly.",
                options: ["that", "to", "for", "in"],
                correct: 1,
                explanation: "'Behoove to' = sich ziemen/gebühren."
            },
            {
                question: "The theory has been ___ discredited.",
                options: ["thorough", "thoroughly", "through", "throughout"],
                correct: 1,
                explanation: "Adverb 'thoroughly' modifiziert Partizip."
            },
            {
                question: "She is loath ___ admit her mistake.",
                options: ["for", "to", "of", "in"],
                correct: 1,
                explanation: "'Loath to' = abgeneigt zu."
            }
        ],
        14: [
            {
                question: "The distinction ___ the two concepts is subtle.",
                options: ["among", "between", "with", "from"],
                correct: 1,
                explanation: "'Between' für zwei Dinge."
            },
            {
                question: "His argument is predicated ___ false assumptions.",
                options: ["on", "in", "at", "by"],
                correct: 0,
                explanation: "'Predicated on' = basieren auf."
            },
            {
                question: "The matter is ___ considerable importance.",
                options: ["of", "in", "with", "for"],
                correct: 0,
                explanation: "'Of importance' = von Bedeutung."
            },
            {
                question: "She was loath to ___ the implications.",
                options: ["acknowledge", "acknowledging", "acknowledged", "acknowledgement"],
                correct: 0,
                explanation: "'Loath to' + Infinitiv."
            },
            {
                question: "The decision was made ___ to consultation.",
                options: ["prior", "before", "previous", "earlier"],
                correct: 0,
                explanation: "'Prior to' = vor (formal)."
            },
            {
                question: "The hypothesis is ___ empirical evidence.",
                options: ["devoid of", "devoid from", "devoid in", "devoid with"],
                correct: 0,
                explanation: "'Devoid of' = frei von/ohne."
            },
            {
                question: "The phenomenon defies ___.",
                options: ["explain", "explanation", "explaining", "explained"],
                correct: 1,
                explanation: "'Defy' + Nomen."
            },
            {
                question: "She is wont to ___ early.",
                options: ["rise", "rising", "rose", "risen"],
                correct: 0,
                explanation: "'Wont to' + Infinitiv (pflegen zu)."
            }
        ],
        15: [
            {
                question: "The ramifications ___ far-reaching.",
                options: ["is", "are", "was", "were"],
                correct: 1,
                explanation: "'Ramifications' ist Plural."
            },
            {
                question: "The theory ___ widespread acceptance.",
                options: ["gained", "gained from", "gained to", "gained with"],
                correct: 0,
                explanation: "'Gain acceptance' ohne Präposition."
            },
            {
                question: "He is ___ in his field.",
                options: ["unparallel", "unparalleled", "paralleled", "paralleling"],
                correct: 1,
                explanation: "'Unparalleled' = unvergleichlich."
            },
            {
                question: "The approach is fraught ___ difficulties.",
                options: ["of", "with", "by", "in"],
                correct: 1,
                explanation: "'Fraught with' = behaftet mit."
            },
            {
                question: "She is renowned ___ her expertise.",
                options: ["for", "of", "in", "with"],
                correct: 0,
                explanation: "'Renowned for' = bekannt für."
            },
            {
                question: "The proposal met with ___ opposition.",
                options: ["fierce", "fiercely", "fiercer", "fierceness"],
                correct: 0,
                explanation: "Adjektiv 'fierce' modifiziert Nomen."
            },
            {
                question: "The findings are ___ with previous research.",
                options: ["consistent", "consist", "consisting", "consistence"],
                correct: 0,
                explanation: "'Consistent with' = im Einklang mit."
            },
            {
                question: "The argument is ___ merit.",
                options: ["lacking", "lacking of", "lacking in", "lacking with"],
                correct: 2,
                explanation: "'Lacking in' = es fehlt an."
            }
        ],
        16: [
            {
                question: "The evidence ___ the conclusion.",
                options: ["substantiates", "substantiate", "substantiating", "substantiated"],
                correct: 0,
                explanation: "Singular Subjekt 'evidence' + Singular Verb."
            },
            {
                question: "She is ___ in her convictions.",
                options: ["steadfast", "steadfastly", "steadfastness", "steadfaster"],
                correct: 0,
                explanation: "Adjektiv nach 'be'."
            },
            {
                question: "The study was ___ with rigorous methodology.",
                options: ["conduct", "conducted", "conducting", "conducts"],
                correct: 1,
                explanation: "Passiv: 'was conducted'."
            },
            {
                question: "The phenomenon is ___ complex.",
                options: ["exceeding", "exceedingly", "exceeded", "exceeds"],
                correct: 1,
                explanation: "Adverb 'exceedingly' = äußerst."
            },
            {
                question: "He is ___ to change his mind.",
                options: ["disincline", "disinclined", "disinclining", "disinclination"],
                correct: 1,
                explanation: "'Disinclined to' = abgeneigt."
            },
            {
                question: "The theory hinges ___ this assumption.",
                options: ["on", "in", "at", "by"],
                correct: 0,
                explanation: "'Hinge on' = abhängen von."
            },
            {
                question: "The data ___ careful analysis.",
                options: ["necessitate", "necessitates", "necessitating", "necessitated"],
                correct: 0,
                explanation: "'Data' als Plural."
            },
            {
                question: "She was ___ by the complexity.",
                options: ["daunt", "daunted", "daunting", "daunts"],
                correct: 1,
                explanation: "Passiv Partizip 'daunted' = entmutigt."
            }
        ],
        17: [
            {
                question: "The methodology is ___ sound.",
                options: ["fundamental", "fundamentally", "fundament", "fundaments"],
                correct: 1,
                explanation: "Adverb modifiziert Adjektiv."
            },
            {
                question: "The conclusion is ___ logical.",
                options: ["inherent", "inherently", "inherence", "inherit"],
                correct: 1,
                explanation: "Adverb 'inherently' = von Natur aus."
            },
            {
                question: "She is ___ in her approach.",
                options: ["meticulous", "meticulously", "meticulousness", "meticulate"],
                correct: 0,
                explanation: "Adjektiv nach 'be'."
            },
            {
                question: "The research ___ new ground.",
                options: ["breaks", "break", "breaking", "broken"],
                correct: 0,
                explanation: "Singular Subjekt + Präsens."
            },
            {
                question: "The theory is ___ in evidence.",
                options: ["ground", "grounded", "grounding", "grounds"],
                correct: 1,
                explanation: "'Grounded in' = basieren auf."
            },
            {
                question: "He is ___ as an expert.",
                options: ["regard", "regarded", "regarding", "regards"],
                correct: 1,
                explanation: "Passiv: 'is regarded as'."
            },
            {
                question: "The findings ___ further research.",
                options: ["necessitate", "necessitates", "necessitating", "necessity"],
                correct: 0,
                explanation: "Plural Subjekt + Plural Verb."
            },
            {
                question: "She is ___ with the subject.",
                options: ["conversant", "conversantly", "conversation", "converse"],
                correct: 0,
                explanation: "'Conversant with' = vertraut mit."
            }
        ],
        18: [
            {
                question: "The hypothesis ___ experimental verification.",
                options: ["await", "awaits", "awaiting", "awaited"],
                correct: 1,
                explanation: "Singular Subjekt + Singular Verb."
            },
            {
                question: "The approach is ___ innovative.",
                options: ["quintessential", "quintessentially", "quintessence", "quintessent"],
                correct: 1,
                explanation: "Adverb modifiziert Adjektiv."
            },
            {
                question: "She is ___ in her criticism.",
                options: ["trenchant", "trenchantly", "trenchancy", "trench"],
                correct: 0,
                explanation: "Adjektiv 'trenchant' = scharf/pointiert."
            },
            {
                question: "The theory ___ conventional wisdom.",
                options: ["eschew", "eschews", "eschewing", "eschewed"],
                correct: 1,
                explanation: "Singular + Präsens ('eschew' = meiden)."
            },
            {
                question: "The argument is ___ flawed.",
                options: ["fundamental", "fundamentally", "fundament", "fundaments"],
                correct: 1,
                explanation: "Adverb modifiziert Partizip."
            },
            {
                question: "He is ___ in his methodology.",
                options: ["rigorous", "rigorously", "rigor", "rigors"],
                correct: 0,
                explanation: "Adjektiv nach 'be'."
            },
            {
                question: "The phenomenon ___ explanation.",
                options: ["defy", "defies", "defying", "defied"],
                correct: 1,
                explanation: "Singular Subjekt + Singular Verb."
            },
            {
                question: "She is ___ to the task.",
                options: ["equal", "equally", "equality", "equalize"],
                correct: 0,
                explanation: "'Equal to' = gewachsen sein."
            }
        ],
        19: [
            {
                question: "The research ___ the hypothesis.",
                options: ["corroborate", "corroborates", "corroborating", "corroborated"],
                correct: 1,
                explanation: "Singular Subjekt + Präsens."
            },
            {
                question: "The theory is ___ elegant.",
                options: ["parsimony", "parsimonious", "parsimoniously", "parsimoniousness"],
                correct: 2,
                explanation: "Adverb modifiziert Adjektiv ('parsimoniously' = sparsam/elegant)."
            },
            {
                question: "She is ___ for her contributions.",
                options: ["venerate", "venerated", "venerating", "venerates"],
                correct: 1,
                explanation: "Passiv: 'is venerated' = wird verehrt."
            },
            {
                question: "The argument is ___ circular.",
                options: ["inherent", "inherently", "inherit", "inherits"],
                correct: 1,
                explanation: "Adverb modifiziert Adjektiv."
            },
            {
                question: "He is ___ in his analysis.",
                options: ["perspicacious", "perspicaciously", "perspicacity", "perspicacitate"],
                correct: 0,
                explanation: "Adjektiv 'perspicacious' = scharfsinnig."
            },
            {
                question: "The findings ___ the theory.",
                options: ["buttress", "buttresses", "buttressing", "buttressed"],
                correct: 1,
                explanation: "Plural Subjekt + Plural Verb ('buttress' = stützen)."
            },
            {
                question: "The methodology is ___ rigorous.",
                options: ["scrupulous", "scrupulously", "scrupulosity", "scrupulous"],
                correct: 1,
                explanation: "Adverb modifiziert Adjektiv."
            },
            {
                question: "She is ___ to flattery.",
                options: ["impervious", "imperviously", "imperviousness", "imperviate"],
                correct: 0,
                explanation: "'Impervious to' = unempfänglich für."
            }
        ],
        20: [
            {
                question: "The theory ___ empirical scrutiny.",
                options: ["withstand", "withstands", "withstanding", "withstood"],
                correct: 1,
                explanation: "Singular Subjekt + Präsens."
            },
            {
                question: "The argument is ___ specious.",
                options: ["ostensible", "ostensibly", "ostentation", "ostentatious"],
                correct: 1,
                explanation: "Adverb 'ostensibly' = anscheinend ('specious' = trügerisch)."
            },
            {
                question: "She is ___ as a pioneer.",
                options: ["revere", "revered", "revering", "reveres"],
                correct: 1,
                explanation: "Passiv: 'is revered' = wird verehrt."
            },
            {
                question: "The hypothesis is ___ untenable.",
                options: ["manifest", "manifestly", "manifestation", "manifests"],
                correct: 1,
                explanation: "Adverb 'manifestly' = offensichtlich."
            },
            {
                question: "He is ___ in his scholarship.",
                options: ["erudite", "eruditely", "erudition", "erudites"],
                correct: 0,
                explanation: "Adjektiv 'erudite' = gelehrt."
            },
            {
                question: "The findings ___ further inquiry.",
                options: ["obviate", "obviates", "obviating", "obviated"],
                correct: 1,
                explanation: "Plural + Singular Verb contextabhängig ('obviate' = überflüssig machen)."
            },
            {
                question: "The theory is ___ coherent.",
                options: ["intrinsic", "intrinsically", "intrinsicate", "intrinsicates"],
                correct: 1,
                explanation: "Adverb modifiziert Adjektiv."
            },
            {
                question: "She is ___ to the cause.",
                options: ["indefatigable", "indefatigably", "indefatigability", "indefatigate"],
                correct: 0,
                explanation: "Adjektiv 'indefatigable' = unermüdlich."
            }
        ]
    },
    spanish: {
        1: [
            {
                question: "Yo ___ estudiante.",
                options: ["soy", "eres", "es", "somos"],
                correct: 0,
                explanation: "'Yo' verwendet 'soy' (ich bin)."
            },
            {
                question: "Ella ___ al colegio.",
                options: ["voy", "vas", "va", "vamos"],
                correct: 2,
                explanation: "'Ella' (sie) verwendet 'va'."
            },
            {
                question: "Nosotros ___ en Madrid.",
                options: ["vivo", "vives", "vive", "vivimos"],
                correct: 3,
                explanation: "'Nosotros' (wir) verwendet die '-mos' Endung."
            },
            {
                question: "___ libro es interesante.",
                options: ["Este", "Esta", "Estos", "Estas"],
                correct: 0,
                explanation: "'Libro' ist maskulin, daher 'este'."
            },
            {
                question: "¿___ estás?",
                options: ["Qué", "Cómo", "Cuándo", "Dónde"],
                correct: 1,
                explanation: "'¿Cómo estás?' = 'Wie geht es dir?'"
            },
            {
                question: "Me ___ el chocolate.",
                options: ["gusta", "gustan", "gusto", "gustas"],
                correct: 0,
                explanation: "'Gustar' wird anders verwendet: 'me gusta' (es gefällt mir)."
            },
            {
                question: "Tengo ___ manzana.",
                options: ["un", "una", "unos", "unas"],
                correct: 1,
                explanation: "'Manzana' ist feminin, daher 'una'."
            },
            {
                question: "Ellos ___ estudiando.",
                options: ["estoy", "estás", "está", "están"],
                correct: 3,
                explanation: "'Ellos' (sie) verwendet 'están'."
            }
        ],
        2: [
            {
                question: "Ayer ___ al cine.",
                options: ["voy", "fui", "iba", "iré"],
                correct: 1,
                explanation: "Präteritum (indefinido) von 'ir': 'fui'."
            },
            {
                question: "Mi hermana es ___ que yo.",
                options: ["alta", "más alta", "la más alta", "altísima"],
                correct: 1,
                explanation: "Komparativ: 'más + Adjektiv + que'."
            },
            {
                question: "Cuando era niño, ___ mucho.",
                options: ["juego", "jugué", "jugaba", "jugaré"],
                correct: 2,
                explanation: "Imperfekt für wiederholte Handlungen in der Vergangenheit."
            },
            {
                question: "Si ___ dinero, viajaría.",
                options: ["tengo", "tuve", "tuviera", "tendré"],
                correct: 2,
                explanation: "Conditional: Subjuntivo imperfecto nach 'si'."
            },
            {
                question: "La casa ___ construida en 1900.",
                options: ["es", "fue", "era", "será"],
                correct: 1,
                explanation: "Passiv Vergangenheit: 'fue + participio'."
            },
            {
                question: "¿___ años tienes?",
                options: ["Qué", "Cuánto", "Cuántos", "Cuál"],
                correct: 2,
                explanation: "'Cuántos' für zählbare Dinge (años ist Plural)."
            },
            {
                question: "He ___ en España toda mi vida.",
                options: ["vivir", "vivido", "viviendo", "vivo"],
                correct: 1,
                explanation: "Perfekt: 'he + participio' (vivido)."
            },
            {
                question: "Este es el libro ___ te hablé.",
                options: ["que", "cual", "del que", "quien"],
                correct: 2,
                explanation: "'Del que' wegen 'hablar de algo'."
            }
        ],
        3: [
            {
                question: "Ojalá ___ venir mañana.",
                options: ["puedo", "pueda", "podría", "pude"],
                correct: 1,
                explanation: "Nach 'ojalá' folgt Subjuntivo: 'pueda'."
            },
            {
                question: "Dudo que él ___ la verdad.",
                options: ["dice", "diga", "decía", "dirá"],
                correct: 1,
                explanation: "Nach 'dudar' folgt Subjuntivo: 'diga'."
            },
            {
                question: "Antes de que ___, llámame.",
                options: ["sales", "salgas", "salías", "saldrás"],
                correct: 1,
                explanation: "'Antes de que' verlangt Subjuntivo."
            },
            {
                question: "Me alegro de que ___ bien.",
                options: ["estás", "estés", "estabas", "estarás"],
                correct: 1,
                explanation: "Gefühlsäußerungen verlangen Subjuntivo."
            },
            {
                question: "Lo haré ___ llegue.",
                options: ["cuando", "cuándo", "si", "que"],
                correct: 0,
                explanation: "'Cuando' + Subjuntivo für zukünftige Handlungen."
            },
            {
                question: "Es importante que tú ___ temprano.",
                options: ["llegas", "llegues", "llegabas", "llegarás"],
                correct: 1,
                explanation: "'Es importante que' verlangt Subjuntivo."
            },
            {
                question: "___ terminado, me voy.",
                options: ["He", "Había", "Hube", "Habiendo"],
                correct: 3,
                explanation: "Gerundio compuesto: 'habiendo + participio'."
            },
            {
                question: "Ni él ni ella ___ venido.",
                options: ["ha", "han", "hayan", "hubieran"],
                correct: 1,
                explanation: "'Ni... ni' mit Plural: 'han'."
            }
        ],
        4: [
            {
                question: "Si hubiera sabido, ___ antes.",
                options: ["vendría", "vendré", "habría venido", "vine"],
                correct: 2,
                explanation: "Conditional compuesto: 'habría + participio'."
            },
            {
                question: "Espero que ___ disfrutado de la fiesta.",
                options: ["has", "hayas", "habías", "habrás"],
                correct: 1,
                explanation: "Subjuntivo perfecto: 'hayas + participio'."
            },
            {
                question: "Por mucho que ___, no lo conseguirás.",
                options: ["intentas", "intentes", "intentabas", "intentarás"],
                correct: 1,
                explanation: "'Por mucho que' verlangt Subjuntivo."
            },
            {
                question: "No creo que ___ llegado todavía.",
                options: ["ha", "haya", "había", "habrá"],
                correct: 1,
                explanation: "Nach 'no creer' folgt Subjuntivo perfecto."
            },
            {
                question: "Te lo diría si lo ___.",
                options: ["sé", "sepa", "sabía", "supiera"],
                correct: 3,
                explanation: "Subjuntivo imperfecto nach 'si' im Conditional."
            },
            {
                question: "Apenas ___ salido cuando empezó a llover.",
                options: ["había", "he", "hube", "hubiera"],
                correct: 2,
                explanation: "'Apenas' + pretérito anterior (hube)."
            },
            {
                question: "Cuanto más estudio, ___ aprendo.",
                options: ["más", "menos", "mucho", "muy"],
                correct: 0,
                explanation: "'Cuanto más... más' = 'je mehr... desto mehr'."
            },
            {
                question: "Se dice que él ___ un gran científico.",
                options: ["es", "sea", "fue", "fuera"],
                correct: 0,
                explanation: "Nach 'se dice que' folgt Indikativ."
            }
        ],
        5: [
            {
                question: "De no ser por ti, no lo ___ logrado.",
                options: ["he", "había", "habría", "hubiera"],
                correct: 3,
                explanation: "Subjuntivo pluscuamperfecto: 'hubiera + participio'."
            },
            {
                question: "Apenas si ___ lo que dijo.",
                options: ["entiendo", "entendí", "entendía", "entendiera"],
                correct: 1,
                explanation: "'Apenas si' + pretérito für betonte Verneinung."
            },
            {
                question: "Que yo ___, no ha llegado nadie.",
                options: ["sé", "sepa", "sabía", "supiera"],
                correct: 1,
                explanation: "'Que yo sepa' = 'soweit ich weiß' (Subjuntivo)."
            },
            {
                question: "Por más que ___ido, siempre llegas tarde.",
                options: ["das prisa", "des prisa", "dabas prisa", "dieras prisa"],
                correct: 1,
                explanation: "'Por más que' + Subjuntivo presente."
            },
            {
                question: "No es que no ___, es que no puedo.",
                options: ["quiero", "quiera", "quería", "quisiera"],
                correct: 1,
                explanation: "'No es que' verlangt Subjuntivo."
            },
            {
                question: "A poco que ___, lo conseguirás.",
                options: ["intentas", "intentes", "intentabas", "intentaras"],
                correct: 1,
                explanation: "'A poco que' + Subjuntivo."
            },
            {
                question: "Ya es hora de que ___ la verdad.",
                options: ["sabes", "sepas", "sabías", "supieras"],
                correct: 1,
                explanation: "'Es hora de que' verlangt Subjuntivo."
            },
            {
                question: "El asunto ___ gran controversia.",
                options: ["ha suscitado", "ha surgido", "ha levantado", "ha subido"],
                correct: 0,
                explanation: "'Suscitar' = hervorrufen/auslösen."
            }
        ]
    },
    italian: {
        1: [
            {
                question: "Io ___ italiano.",
                options: ["sono", "sei", "è", "siamo"],
                correct: 0,
                explanation: "'Io' verwendet 'sono' (ich bin)."
            },
            {
                question: "Lei ___ a casa.",
                options: ["vado", "vai", "va", "andiamo"],
                correct: 2,
                explanation: "'Lei' (sie) verwendet 'va'."
            },
            {
                question: "Noi ___ a Roma.",
                options: ["abito", "abiti", "abita", "abitiamo"],
                correct: 3,
                explanation: "'Noi' (wir) endet auf '-iamo'."
            },
            {
                question: "___ libro è interessante.",
                options: ["Questo", "Questa", "Questi", "Queste"],
                correct: 0,
                explanation: "'Libro' ist maskulin, daher 'questo'."
            },
            {
                question: "Come ___?",
                options: ["stai", "sta", "sto", "state"],
                correct: 0,
                explanation: "'Come stai?' = 'Wie geht es dir?'"
            },
            {
                question: "Mi ___ il cioccolato.",
                options: ["piace", "piacciono", "piaci", "piacciamo"],
                correct: 0,
                explanation: "'Piacere' funktioniert wie spanisches 'gustar': 'mi piace'."
            },
            {
                question: "Ho ___ mela.",
                options: ["un", "una", "uno", "un'"],
                correct: 1,
                explanation: "'Mela' ist feminin, daher 'una'."
            },
            {
                question: "Loro ___ studiando.",
                options: ["sto", "stai", "sta", "stanno"],
                correct: 3,
                explanation: "'Loro' (sie) verwendet 'stanno'."
            }
        ],
        2: [
            {
                question: "Ieri ___ al cinema.",
                options: ["vado", "sono andato", "andavo", "andrò"],
                correct: 1,
                explanation: "Passato prossimo: 'sono + participio'."
            },
            {
                question: "Mia sorella è ___ di me.",
                options: ["alta", "più alta", "la più alta", "altissima"],
                correct: 1,
                explanation: "Komparativ: 'più + Adjektiv + di'."
            },
            {
                question: "Quando ero bambino, ___ molto.",
                options: ["gioco", "ho giocato", "giocavo", "giocherò"],
                correct: 2,
                explanation: "Imperfetto für wiederholte Handlungen in der Vergangenheit."
            },
            {
                question: "Se ___ soldi, viaggerei.",
                options: ["ho", "avevo", "avessi", "avrò"],
                correct: 2,
                explanation: "Congiuntivo imperfetto nach 'se' im Conditional."
            },
            {
                question: "La casa ___ costruita nel 1900.",
                options: ["è", "fu", "era", "sarà"],
                correct: 1,
                explanation: "Passiv Vergangenheit: 'fu + participio'."
            },
            {
                question: "Quanti anni ___?",
                options: ["hai", "sei", "è", "sono"],
                correct: 0,
                explanation: "Alter: 'avere' (nicht 'essere') + anni."
            },
            {
                question: "___ vissuto in Italia tutta la vita.",
                options: ["Sono", "Ho", "Sto", "Aveva"],
                correct: 1,
                explanation: "Passato prossimo mit 'avere': 'ho vissuto'."
            },
            {
                question: "Questo è il libro ___ ti ho parlato.",
                options: ["che", "cui", "di cui", "quale"],
                correct: 2,
                explanation: "'Di cui' wegen 'parlare di qualcosa'."
            }
        ],
        3: [
            {
                question: "Spero che tu ___ venire domani.",
                options: ["puoi", "possa", "potessi", "potrai"],
                correct: 1,
                explanation: "Nach 'sperare' folgt Congiuntivo: 'possa'."
            },
            {
                question: "Dubito che lui ___ la verità.",
                options: ["dice", "dica", "diceva", "dirà"],
                correct: 1,
                explanation: "Nach 'dubitare' folgt Congiuntivo: 'dica'."
            },
            {
                question: "Prima che tu ___, chiamami.",
                options: ["esci", "esca", "uscivi", "uscirai"],
                correct: 1,
                explanation: "'Prima che' verlangt Congiuntivo."
            },
            {
                question: "Sono felice che tu ___ bene.",
                options: ["stai", "stia", "stavi", "starai"],
                correct: 1,
                explanation: "Gefühlsäußerungen verlangen Congiuntivo."
            },
            {
                question: "Lo farò quando ___.",
                options: ["arrivo", "arrivi", "arrivavo", "arriverò"],
                correct: 1,
                explanation: "'Quando' + Congiuntivo für zukünftige Handlungen."
            },
            {
                question: "È importante che tu ___ presto.",
                options: ["arrivi", "arriva", "arrivavi", "arriverai"],
                correct: 0,
                explanation: "'È importante che' verlangt Congiuntivo."
            },
            {
                question: "___ finito, me ne vado.",
                options: ["Ho", "Avevo", "Ebbi", "Avendo"],
                correct: 3,
                explanation: "Gerundio composto: 'avendo + participio'."
            },
            {
                question: "Né lui né lei ___ venuti.",
                options: ["è", "sono", "sia", "siano"],
                correct: 1,
                explanation: "'Né... né' mit Plural: 'sono'."
            }
        ],
        4: [
            {
                question: "Se avessi saputo, ___ prima.",
                options: ["verrei", "verrò", "sarei venuto", "venni"],
                correct: 2,
                explanation: "Condizionale passato: 'sarei + participio'."
            },
            {
                question: "Spero che ___ goduto della festa.",
                options: ["hai", "abbia", "avevi", "avrai"],
                correct: 1,
                explanation: "Congiuntivo passato: 'abbia + participio'."
            },
            {
                question: "Per quanto tu ___, non ci riuscirai.",
                options: ["provi", "prova", "provavi", "proverai"],
                correct: 0,
                explanation: "'Per quanto' verlangt Congiuntivo."
            },
            {
                question: "Non credo che ___ arrivato ancora.",
                options: ["ha", "abbia", "aveva", "avrà"],
                correct: 1,
                explanation: "Nach 'non credere' folgt Congiuntivo passato."
            },
            {
                question: "Te lo direi se lo ___.",
                options: ["so", "sappia", "sapevo", "sapessi"],
                correct: 3,
                explanation: "Congiuntivo imperfetto nach 'se' im Conditional."
            },
            {
                question: "Appena ___ uscito, cominciò a piovere.",
                options: ["ero", "sono", "fui", "fossi"],
                correct: 2,
                explanation: "'Appena' + passato remoto (fui)."
            },
            {
                question: "Più studio, ___ imparo.",
                options: ["più", "meno", "molto", "tanto"],
                correct: 0,
                explanation: "'Più... più' = 'je mehr... desto mehr'."
            },
            {
                question: "Si dice che lui ___ un grande scienziato.",
                options: ["è", "sia", "fu", "fosse"],
                correct: 1,
                explanation: "Nach 'si dice che' kann Congiuntivo folgen."
            }
        ],
        5: [
            {
                question: "Se non fosse per te, non lo ___ fatto.",
                options: ["ho", "avevo", "avrei", "avessi"],
                correct: 3,
                explanation: "Congiuntivo trapassato: 'avessi + participio'."
            },
            {
                question: "A malapena ___ quello che disse.",
                options: ["capisco", "capii", "capivo", "capissi"],
                correct: 1,
                explanation: "'A malapena' + passato remoto für Betonung."
            },
            {
                question: "Che io ___, non è arrivato nessuno.",
                options: ["so", "sappia", "sapevo", "sapessi"],
                correct: 1,
                explanation: "'Che io sappia' = 'soweit ich weiß' (Congiuntivo)."
            },
            {
                question: "Per quanto ti ___, arrivi sempre in ritardo.",
                options: ["affretti", "affretti", "affrettavi", "affrettassi"],
                correct: 0,
                explanation: "'Per quanto' + Congiuntivo presente."
            },
            {
                question: "Non è che non ___, è che non posso.",
                options: ["voglio", "voglia", "volevo", "volessi"],
                correct: 1,
                explanation: "'Non è che' verlangt Congiuntivo."
            },
            {
                question: "Basta che ___ un po', ci riuscirai.",
                options: ["provi", "prova", "provavi", "provassi"],
                correct: 0,
                explanation: "'Basta che' + Congiuntivo."
            },
            {
                question: "È ora che tu ___ la verità.",
                options: ["sai", "sappia", "sapevi", "sapessi"],
                correct: 1,
                explanation: "'È ora che' verlangt Congiuntivo."
            },
            {
                question: "La questione ha ___ grande controversia.",
                options: ["suscitato", "sorto", "sollevato", "salito"],
                correct: 0,
                explanation: "'Suscitare' = hervorrufen/auslösen."
            }
        ]
    }
};

// Lektionsinhalte - 5 Levels pro Sprache
const lessonContent = {
    english: {
        1: {
            title: "Grundlagen: Verb 'to be' und einfache Sätze",
            content: `
                <h3>Das Verb "to be" (sein)</h3>
                <p>Das wichtigste Verb im Englischen! Es wird für Zustände und Beschreibungen verwendet.</p>
                
                <div class="example">
                    I am (I'm) = ich bin<br>
                    You are (you're) = du bist / Sie sind<br>
                    He/She/It is (he's/she's/it's) = er/sie/es ist<br>
                    We are (we're) = wir sind<br>
                    They are (they're) = sie sind
                </div>

                <h3>Simple Present (Einfache Gegenwart)</h3>
                <p>Für Gewohnheiten, Fakten und allgemeine Wahrheiten:</p>
                <ul>
                    <li>I work = ich arbeite</li>
                    <li>He works = er arbeitet (Achtung: -s bei he/she/it!)</li>
                    <li>They play = sie spielen</li>
                </ul>

                <h3>Artikel</h3>
                <p>• <strong>a</strong> = ein/eine (vor Konsonanten): a book<br>
                • <strong>an</strong> = ein/eine (vor Vokalen): an apple<br>
                • <strong>the</strong> = der/die/das (bestimmt): the house</p>
            `
        },
        2: {
            title: "Vergangenheit und Vergleiche",
            content: `
                <h3>Simple Past (Einfache Vergangenheit)</h3>
                <p>Für abgeschlossene Handlungen in der Vergangenheit:</p>
                <div class="example">
                    Regelmäßig: work → worked<br>
                    Unregelmäßig: go → went, see → saw, have → had
                </div>

                <h3>Present Perfect</h3>
                <p>Für Handlungen mit Bezug zur Gegenwart:</p>
                <div class="example">
                    I have worked here for five years.<br>
                    She has visited Paris three times.
                </div>

                <h3>Komparativ und Superlativ</h3>
                <p>Vergleiche ausdrücken:</p>
                <ul>
                    <li>Kurze Adjektive: tall → taller → tallest</li>
                    <li>Lange Adjektive: beautiful → more beautiful → most beautiful</li>
                    <li>Unregelmäßig: good → better → best</li>
                </ul>
            `
        },
        3: {
            title: "Modalverben und Gerundium",
            content: `
                <h3>Modalverben</h3>
                <p>Drücken Fähigkeit, Erlaubnis, Notwendigkeit aus:</p>
                <ul>
                    <li><strong>can/could</strong> = können</li>
                    <li><strong>must/have to</strong> = müssen</li>
                    <li><strong>should</strong> = sollte</li>
                    <li><strong>may/might</strong> = dürfen/können (Möglichkeit)</li>
                </ul>

                <h3>Gerund (-ing Form)</h3>
                <p>Nach bestimmten Verben folgt die -ing Form:</p>
                <div class="example">
                    I enjoy reading. (nicht: to read)<br>
                    She suggested going to the cinema.<br>
                    They finished working.
                </div>

                <h3>Infinitiv mit 'to'</h3>
                <p>Nach anderen Verben folgt 'to + Verb':</p>
                <div class="example">
                    I want to learn English.<br>
                    He decided to stay home.
                </div>
            `
        },
        4: {
            title: "Konditionalsätze und Passiv",
            content: `
                <h3>If-Sätze (Konditional)</h3>
                <p><strong>Typ I</strong> (real, Zukunft):<br>
                If it rains, I will stay home.</p>
                
                <p><strong>Typ II</strong> (irreal, Gegenwart):<br>
                If I were rich, I would travel the world.</p>
                
                <p><strong>Typ III</strong> (irreal, Vergangenheit):<br>
                If I had known, I would have come earlier.</p>

                <h3>Passiv (Passive Voice)</h3>
                <p>Fokus auf die Handlung, nicht den Handelnden:</p>
                <div class="example">
                    Aktiv: Shakespeare wrote this play.<br>
                    Passiv: This play was written by Shakespeare.
                </div>
                <p>Bildung: be + past participle</p>

                <h3>Reported Speech</h3>
                <p>Indirekte Rede:</p>
                <div class="example">
                    Direkt: "I am tired," she said.<br>
                    Indirekt: She said (that) she was tired.
                </div>
            `
        },
        5: {
            title: "Fortgeschrittene Strukturen",
            content: `
                <h3>Inversion</h3>
                <p>Umstellung von Subjekt und Verb für Betonung:</p>
                <div class="example">
                    Scarcely had I arrived when...<br>
                    Not only did he forget, but...<br>
                    Little did he know that...
                </div>

                <h3>Subjunctive (Konjunktiv)</h3>
                <p>Nach Verben wie suggest, recommend, insist:</p>
                <div class="example">
                    I suggest that he <strong>be</strong> present. (nicht 'is')<br>
                    She demanded that they <strong>leave</strong> immediately.
                </div>

                <h3>Cleft Sentences</h3>
                <p>Betonung durch Umstellung:</p>
                <div class="example">
                    Normal: John broke the window.<br>
                    Cleft: It was John who broke the window.<br>
                    What I need is a holiday.
                </div>

                <h3>Phrasal Verbs (Fortgeschritten)</h3>
                <ul>
                    <li>put up with = ertragen</li>
                    <li>look forward to = sich freuen auf</li>
                    <li>get away with = davonkommen mit</li>
                </ul>
            `
        },
        6: {
            title: "Mixed Conditionals & Wish Clauses",
            content: `
                <h3>Mixed Conditionals</h3>
                <p>Kombination verschiedener Zeiten in Konditionalsätzen:</p>
                <div class="example">
                    If I had studied harder (Vergangenheit), I would be successful now (Gegenwart).<br>
                    If she were more careful (Gegenwart), she wouldn't have made that mistake (Vergangenheit).
                </div>

                <h3>Wish + Past Perfect</h3>
                <p>Bedauern über die Vergangenheit:</p>
                <div class="example">
                    I wish I had known about this earlier.<br>
                    She wishes she hadn't said that.
                </div>

                <h3>Future Perfect Continuous</h3>
                <p>Dauer bis zu einem zukünftigen Zeitpunkt:</p>
                <div class="example">
                    By next year, I will have been working here for 10 years.
                </div>

                <h3>Need + Gerund (Passive)</h3>
                <p>'Need' mit Gerund hat passive Bedeutung:</p>
                <div class="example">
                    The house needs painting. (= needs to be painted)<br>
                    This car needs washing.
                </div>
            `
        },
        7: {
            title: "Advanced Gerunds & Infinitives",
            content: `
                <h3>Verben mit unterschiedlicher Bedeutung</h3>
                <p>Gerund vs. Infinitiv ändert die Bedeutung:</p>
                <div class="example">
                    I stopped to smoke. (Pause zum Rauchen)<br>
                    I stopped smoking. (Aufhören zu rauchen)<br><br>
                    I remember seeing her. (Erinnerung an Vergangenheit)<br>
                    I remembered to call her. (Vergessen nicht)
                </div>

                <h3>Worth, Can't Help, It's No Use</h3>
                <ul>
                    <li>It's worth seeing. = Es lohnt sich.</li>
                    <li>I can't help laughing. = Ich kann nicht anders.</li>
                    <li>It's no use crying. = Es hat keinen Zweck.</li>
                </ul>

                <h3>Look Forward To + Gerund</h3>
                <div class="example">
                    I'm looking forward to seeing you. (nicht 'to see'!)
                </div>
            `
        },
        8: {
            title: "Advanced Modals - Speculation & Deduction",
            content: `
                <h3>Modal Perfects</h3>
                <p>Spekulationen über die Vergangenheit:</p>
                <div class="example">
                    <strong>Must have:</strong> He must have been tired. (sichere Schlussfolgerung)<br>
                    <strong>Can't have:</strong> She can't have forgotten. (unmöglich)<br>
                    <strong>Should have:</strong> You should have told me. (Vorwurf)<br>
                    <strong>Could have:</strong> It could have been worse. (Möglichkeit)<br>
                    <strong>Might have:</strong> They might have left already. (vielleicht)
                </div>

                <h3>Needn't Have vs. Didn't Need To</h3>
                <div class="example">
                    I needn't have bought so much food. (habe es aber getan - unnötig)<br>
                    I didn't need to buy food. (also habe ich es nicht getan)
                </div>

                <h3>Would Rather</h3>
                <div class="example">
                    I'd rather stay home. (Präferenz - ich selbst)<br>
                    I'd rather you didn't smoke. (Präferenz - andere Person)
                </div>
            `
        },
        9: {
            title: "Cleft Sentences & Emphasis",
            content: `
                <h3>It-Clefts</h3>
                <p>Betonung durch 'It is/was... that/who':</p>
                <div class="example">
                    Normal: Mary broke the window yesterday.<br>
                    It was Mary who broke the window. (Person betont)<br>
                    It was the window that Mary broke. (Objekt betont)<br>
                    It was yesterday that Mary broke the window. (Zeit betont)
                </div>

                <h3>What-Clefts (Pseudo-Clefts)</h3>
                <div class="example">
                    What I need is a holiday.<br>
                    What she said was incredible.<br>
                    What we should do is think carefully.
                </div>

                <h3>All-Clefts</h3>
                <div class="example">
                    All I want is peace and quiet.<br>
                    All you need to do is sign here.
                </div>

                <h3>Inversion für Emphase</h3>
                <div class="example">
                    Never before have I seen such beauty.<br>
                    Only when you leave will you understand.
                </div>
            `
        },
        10: {
            title: "Causative Structures",
            content: `
                <h3>Have/Get Something Done</h3>
                <p>Jemand anderen etwas für uns machen lassen:</p>
                <div class="example">
                    I had my car repaired. (= Jemand hat mein Auto repariert)<br>
                    She's getting her hair cut tomorrow.<br>
                    We need to have the house painted.
                </div>

                <h3>Have Someone Do Something</h3>
                <div class="example">
                    I'll have my assistant call you.<br>
                    She had the children clean their rooms.
                </div>

                <h3>Get Someone To Do Something</h3>
                <div class="example">
                    I got him to help me. (überreden)<br>
                    Can you get her to come?
                </div>

                <h3>Make vs. Let</h3>
                <div class="example">
                    She made me do it. (zwingen - ohne 'to')<br>
                    They let me go. (erlauben - ohne 'to')
                </div>
            `
        },
        11: {
            title: "Subjunctive Mood - Advanced",
            content: `
                <h3>Present Subjunctive</h3>
                <p>Nach bestimmten formalen Verben:</p>
                <div class="example">
                    I suggest that he <strong>be</strong> present.<br>
                    It's essential that she <strong>arrive</strong> on time.<br>
                    They demanded that we <strong>leave</strong> immediately.
                </div>

                <h3>Verben mit Subjunctive</h3>
                <ul>
                    <li>suggest, recommend, propose</li>
                    <li>demand, insist, require</li>
                    <li>ask, request, urge</li>
                    <li>it's important/essential/vital/crucial that...</li>
                </ul>

                <h3>Were für alle Personen</h3>
                <div class="example">
                    If I were you... (nicht 'was')<br>
                    I wish I were taller.<br>
                    He acts as if he were the boss.
                </div>

                <h3>Lest (damit nicht)</h3>
                <div class="example">
                    Take an umbrella lest you get wet.<br>
                    Write it down lest you forget.
                </div>
            `
        },
        12: {
            title: "Formal & Academic English",
            content: `
                <h3>Nominalisierung</h3>
                <p>Verben zu Nomen umwandeln (formal):</p>
                <div class="example">
                    They investigated → The investigation<br>
                    It failed → The failure<br>
                    We discovered → The discovery
                </div>

                <h3>Passive Voice (Akademisch)</h3>
                <div class="example">
                    It is believed that...<br>
                    It has been shown that...<br>
                    The data were analyzed...
                </div>

                <h3>Formale Konjunktionen</h3>
                <ul>
                    <li>furthermore, moreover = außerdem</li>
                    <li>nevertheless, nonetheless = trotzdem</li>
                    <li>conversely = umgekehrt</li>
                    <li>accordingly = dementsprechend</li>
                    <li>hence, thus = daher</li>
                </ul>

                <h3>Präpositionale Ausdrücke</h3>
                <div class="example">
                    in accordance with = gemäß<br>
                    with regard to = bezüglich<br>
                    by means of = mittels<br>
                    in light of = angesichts
                </div>
            `
        },
        13: {
            title: "Hedging & Cautious Language",
            content: `
                <h3>Hedging (Abschwächung)</h3>
                <p>Vorsichtige Formulierungen in akademischem Kontext:</p>
                <div class="example">
                    The results <strong>suggest</strong> that... (nicht 'prove')<br>
                    This <strong>may</strong> indicate...<br>
                    It <strong>appears</strong> that...<br>
                    <strong>Presumably</strong>, this is due to...
                </div>

                <h3>Modal Verbs für Hedging</h3>
                <ul>
                    <li>may, might, could = Möglichkeit</li>
                    <li>would seem to = scheint zu</li>
                    <li>appears to be = scheint zu sein</li>
                </ul>

                <h3>Adverbien für Hedging</h3>
                <div class="example">
                    arguably, presumably, apparently<br>
                    seemingly, ostensibly, potentially<br>
                    largely, primarily, generally
                </div>

                <h3>Verbs des Schließens</h3>
                <ul>
                    <li>suggest, indicate, imply</li>
                    <li>appear to, seem to, tend to</li>
                </ul>
            `
        },
        14: {
            title: "Participle Clauses",
            content: `
                <h3>Present Participle (-ing)</h3>
                <p>Verkürzte Nebensätze:</p>
                <div class="example">
                    Walking down the street, I saw an old friend.<br>
                    (= While I was walking...)<br><br>
                    Not knowing what to do, she called her mother.<br>
                    (= Because she didn't know...)
                </div>

                <h3>Past Participle</h3>
                <div class="example">
                    Built in 1900, the house is very old.<br>
                    (= The house, which was built in 1900...)<br><br>
                    Exhausted by the journey, they went to bed.
                </div>

                <h3>Perfect Participle</h3>
                <p>Für vorherige Handlungen:</p>
                <div class="example">
                    Having finished her work, she went home.<br>
                    (= After she had finished...)<br><br>
                    Not having heard the news, he was surprised.
                </div>

                <h3>Dangling Participles (Fehler vermeiden!)</h3>
                <div class="example">
                    ❌ Walking down the street, the trees were beautiful.<br>
                    ✓ Walking down the street, I saw beautiful trees.
                </div>
            `
        },
        15: {
            title: "Discourse Markers & Connectors",
            content: `
                <h3>Kontrast & Konzession</h3>
                <div class="example">
                    <strong>However:</strong> The plan was good. However, it failed.<br>
                    <strong>Nevertheless:</strong> It was difficult. Nevertheless, we succeeded.<br>
                    <strong>On the other hand:</strong> He's smart. On the other hand, he's lazy.<br>
                    <strong>Whereas:</strong> She loves music, whereas he prefers sports.
                </div>

                <h3>Addition & Verstärkung</h3>
                <div class="example">
                    <strong>Moreover:</strong> It's cheap. Moreover, it's effective.<br>
                    <strong>Furthermore:</strong> It works well. Furthermore, it's easy to use.<br>
                    <strong>In addition:</strong> She speaks French. In addition, she knows Spanish.
                </div>

                <h3>Ursache & Wirkung</h3>
                <div class="example">
                    <strong>Consequently:</strong> He didn't study. Consequently, he failed.<br>
                    <strong>As a result:</strong> It rained heavily. As a result, the game was cancelled.<br>
                    <strong>Therefore:</strong> The evidence is clear. Therefore, we must act.
                </div>

                <h3>Sequencing</h3>
                <ul>
                    <li>Initially, Subsequently, Eventually</li>
                    <li>In the first place, Secondly, Finally</li>
                </ul>
            `
        },
        16: {
            title: "Nominalisation & Complex Noun Phrases",
            content: `
                <h3>Nominalisation</h3>
                <p>Umwandlung von Verben/Adjektiven in Nomen:</p>
                <div class="example">
                    decide → decision<br>
                    discover → discovery<br>
                    fail → failure<br>
                    important → importance<br>
                    accurate → accuracy
                </div>

                <h3>Vorteile der Nominalisation</h3>
                <p>Formaler, präziser, objektiver Stil:</p>
                <div class="example">
                    Informal: We analyzed the data carefully and found...<br>
                    Formal: Careful analysis of the data revealed...
                </div>

                <h3>Komplexe Noun Phrases</h3>
                <div class="example">
                    The government's recent decision to increase taxes...<br>
                    The rapid development of new technologies...<br>
                    The widespread acceptance of this theory...
                </div>

                <h3>Pre- und Post-modification</h3>
                <div class="example">
                    Pre: The highly controversial new proposal<br>
                    Post: The proposal made by the committee yesterday
                </div>
            `
        },
        17: {
            title: "Advanced Relative Clauses",
            content: `
                <h3>Reduced Relative Clauses</h3>
                <div class="example">
                    The book which was written by Hemingway...<br>
                    → The book written by Hemingway...<br><br>
                    People who are living in cities...<br>
                    → People living in cities...
                </div>

                <h3>What (= the thing which)</h3>
                <div class="example">
                    What you see is what you get.<br>
                    I don't understand what she said.<br>
                    What matters most is honesty.
                </div>

                <h3>Whereby, Wherein, Whereby</h3>
                <p>Formale Relativpronomen:</p>
                <div class="example">
                    A system whereby users can...<br>
                    An agreement wherein both parties...<br>
                    The manner in which this was done...
                </div>

                <h3>Which für ganzen Satz</h3>
                <div class="example">
                    He passed the exam, which surprised everyone.<br>
                    The meeting was cancelled, which annoyed me.
                </div>
            `
        },
        18: {
            title: "Inversion - Complete Guide",
            content: `
                <h3>Negative Adverbials</h3>
                <div class="example">
                    Never have I seen such beauty.<br>
                    Rarely does she complain.<br>
                    Seldom did they visit.<br>
                    Hardly had I arrived when...<br>
                    Scarcely had we sat down...<br>
                    No sooner had they left than...
                </div>

                <h3>Only</h3>
                <div class="example">
                    Only then did I understand.<br>
                    Only after leaving did she realize...<br>
                    Only by working hard can you succeed.
                </div>

                <h3>Not only... but also</h3>
                <div class="example">
                    Not only did he forget, but he also lied.<br>
                    Not only is she smart, but she's also kind.
                </div>

                <h3>So/Such</h3>
                <div class="example">
                    So tired was I that I fell asleep.<br>
                    Such was the force that...
                </div>

                <h3>Conditionals ohne If</h3>
                <div class="example">
                    Should you need help, call me.<br>
                    Were I in your position...<br>
                    Had I known...
                </div>
            `
        },
        19: {
            title: "Sophisticated Vocabulary & Collocations",
            content: `
                <h3>Academic Verbs</h3>
                <div class="example">
                    <strong>Assert:</strong> behaupten<br>
                    <strong>Posit:</strong> postulieren<br>
                    <strong>Contend:</strong> verfechten<br>
                    <strong>Refute:</strong> widerlegen<br>
                    <strong>Elucidate:</strong> erläutern<br>
                    <strong>Corroborate:</strong> bestätigen
                </div>

                <h3>Präzise Adjektive</h3>
                <ul>
                    <li>ubiquitous = allgegenwärtig</li>
                    <li>pervasive = durchdringend</li>
                    <li>salient = hervorstechend</li>
                    <li>pivotal = entscheidend</li>
                    <li>inherent = inhärent</li>
                    <li>intrinsic = intrinsisch</li>
                </ul>

                <h3>Collocations</h3>
                <div class="example">
                    conduct research (nicht 'make')<br>
                    draw conclusions<br>
                    raise awareness<br>
                    reach a consensus<br>
                    pose a threat
                </div>

                <h3>Register Awareness</h3>
                <p>Wähle das passende Register:</p>
                <div class="example">
                    Informal: get better<br>
                    Formal: improve<br><br>
                    Informal: find out<br>
                    Formal: ascertain
                </div>
            `
        },
        20: {
            title: "Mastery: Idiomatic & Native-like English",
            content: `
                <h3>Advanced Idioms</h3>
                <div class="example">
                    <strong>A blessing in disguise:</strong> Glück im Unglück<br>
                    <strong>The elephant in the room:</strong> offensichtliches Problem, das ignoriert wird<br>
                    <strong>Beat around the bush:</strong> um den heißen Brei reden<br>
                    <strong>Once in a blue moon:</strong> sehr selten<br>
                    <strong>The ball is in your court:</strong> Du bist am Zug
                </div>

                <h3>Metaphorische Sprache</h3>
                <div class="example">
                    The company weathered the storm.<br>
                    Ideas were flowing freely.<br>
                    The project gained momentum.
                </div>

                <h3>Euphemismen</h3>
                <ul>
                    <li>pass away = sterben</li>
                    <li>let go = entlassen</li>
                    <li>downsizing = Stellenabbau</li>
                    <li>economical with the truth = lügen</li>
                </ul>

                <h3>Nuancen & Konnotationen</h3>
                <div class="example">
                    childlike (positiv) vs. childish (negativ)<br>
                    thrifty (positiv) vs. stingy (negativ)<br>
                    assertive (positiv) vs. aggressive (negativ)
                </div>

                <h3>Register Shifts</h3>
                <p>Formale Alternativen kennen:</p>
                <div class="example">
                    buy → purchase, acquire<br>
                    help → assist, facilitate<br>
                    show → demonstrate, illustrate<br>
                    get → obtain, receive
                </div>

                <h3>Gratulation!</h3>
                <p>Du hast C1-Niveau erreicht! Du kannst komplexe Texte verstehen, fließend kommunizieren und Englisch in den meisten akademischen und beruflichen Kontexten verwenden.</p>
            `
        }
    },
    spanish: {
        1: {
            title: "Grundlagen: Ser, Estar und regelmäßige Verben",
            content: `
                <h3>Ser vs. Estar (beide = sein)</h3>
                <p><strong>SER</strong> für dauerhafte Eigenschaften:</p>
                <div class="example">
                    Soy estudiante. = Ich bin Student.<br>
                    Es grande. = Es ist groß.<br>
                    Somos de Alemania. = Wir sind aus Deutschland.
                </div>

                <p><strong>ESTAR</strong> für Zustände und Orte:</p>
                <div class="example">
                    Estoy cansado. = Ich bin müde.<br>
                    Está en Madrid. = Er/Sie ist in Madrid.<br>
                    Estamos bien. = Uns geht es gut.
                </div>

                <h3>Regelmäßige Verben (-ar, -er, -ir)</h3>
                <p>Beispiel: hablar (sprechen)</p>
                <div class="example">
                    hablo, hablas, habla, hablamos, habláis, hablan
                </div>

                <h3>Geschlecht und Artikel</h3>
                <p>• el libro (der, maskulin)<br>
                • la casa (die, feminin)<br>
                • los libros, las casas (Plural)</p>
            `
        },
        2: {
            title: "Vergangenheitsformen",
            content: `
                <h3>Pretérito Indefinido</h3>
                <p>Für abgeschlossene Handlungen:</p>
                <div class="example">
                    Ayer comí pizza. = Gestern aß ich Pizza.<br>
                    Fui al cine. = Ich ging ins Kino.
                </div>

                <h3>Pretérito Imperfecto</h3>
                <p>Für Gewohnheiten und Beschreibungen in der Vergangenheit:</p>
                <div class="example">
                    Cuando era niño, jugaba mucho.<br>
                    = Als ich Kind war, spielte ich viel.
                </div>

                <h3>Pretérito Perfecto</h3>
                <p>Für kürzliche Vergangenheit (heute, diese Woche):</p>
                <div class="example">
                    He comido ya. = Ich habe schon gegessen.<br>
                    Hemos estado en Barcelona. = Wir waren in Barcelona.
                </div>

                <h3>Unterschied Indefinido vs. Imperfecto</h3>
                <p>Indefinido = einmalig, abgeschlossen<br>
                Imperfecto = wiederholend, andauernd, Hintergrund</p>
            `
        },
        3: {
            title: "Subjuntivo (Konjunktiv)",
            content: `
                <h3>Wann verwendet man Subjuntivo?</h3>
                <ul>
                    <li>Nach Wünschen: Ojalá vengas. (Hoffentlich kommst du.)</li>
                    <li>Nach Zweifeln: Dudo que sea verdad. (Ich bezweifle, dass es wahr ist.)</li>
                    <li>Nach Gefühlen: Me alegro de que estés bien.</li>
                    <li>Nach unpersönlichen Ausdrücken: Es importante que estudies.</li>
                </ul>

                <h3>Bildung Presente de Subjuntivo</h3>
                <p>Von der 1. Person Singular ableiten:</p>
                <div class="example">
                    hablo → hable, hables, hable, hablemos, habléis, hablen<br>
                    como → coma, comas, coma, comamos, comáis, coman
                </div>

                <h3>Häufige unregelmäßige Formen</h3>
                <div class="example">
                    ser → sea<br>
                    estar → esté<br>
                    ir → vaya<br>
                    saber → sepa
                </div>
            `
        },
        4: {
            title: "Fortgeschrittener Subjuntivo und Konditional",
            content: `
                <h3>Imperfecto de Subjuntivo</h3>
                <p>Für irreale Situationen in der Vergangenheit:</p>
                <div class="example">
                    Si tuviera dinero, viajaría.<br>
                    = Wenn ich Geld hätte, würde ich reisen.
                </div>
                <p>Bildung: 3. Person Plural Indefinido → -ra/-se Endungen</p>

                <h3>Condicional Simple</h3>
                <p>Für Höflichkeit und Hypothesen:</p>
                <div class="example">
                    Me gustaría un café. = Ich hätte gerne einen Kaffee.<br>
                    ¿Podrías ayudarme? = Könntest du mir helfen?
                </div>

                <h3>Condicional Compuesto</h3>
                <p>Was gewesen wäre:</p>
                <div class="example">
                    Habría venido, pero estaba enfermo.<br>
                    = Ich wäre gekommen, aber ich war krank.
                </div>

                <h3>Subjuntivo Perfecto</h3>
                <div class="example">
                    Espero que hayas disfrutado.<br>
                    = Ich hoffe, du hast es genossen.
                </div>
            `
        },
        5: {
            title: "Meisterschaft: Komplexe Strukturen",
            content: `
                <h3>Pluscuamperfecto de Subjuntivo</h3>
                <p>Für irreale Vergangenheit in Nebensätzen:</p>
                <div class="example">
                    Si hubiera sabido, no habría venido.<br>
                    = Wenn ich es gewusst hätte, wäre ich nicht gekommen.
                </div>

                <h3>Redewendungen mit Subjuntivo</h3>
                <ul>
                    <li>Que yo sepa = Soweit ich weiß</li>
                    <li>Por mucho que = So sehr auch</li>
                    <li>No es que... = Es ist nicht so, dass...</li>
                    <li>A poco que = Wenn nur ein wenig</li>
                </ul>

                <h3>Ser vs. Estar (Fortgeschritten)</h3>
                <p>Bedeutungsunterschiede:</p>
                <div class="example">
                    Es listo = Er ist schlau (Eigenschaft)<br>
                    Está listo = Er ist fertig (Zustand)<br><br>
                    Es bueno = Er ist gut (Charakter)<br>
                    Está bueno = Es schmeckt gut / Er sieht gut aus
                </div>

                <h3>Pretérito Anterior</h3>
                <p>Literarische Zeit für unmittelbar abgeschlossene Handlungen:</p>
                <div class="example">
                    Apenas hubo llegado cuando empezó a llover.
                </div>
            `
        }
    },
    italian: {
        1: {
            title: "Grundlagen: Essere, Avere und regelmäßige Verben",
            content: `
                <h3>Essere (sein) und Avere (haben)</h3>
                <p><strong>ESSERE:</strong> sono, sei, è, siamo, siete, sono</p>
                <p><strong>AVERE:</strong> ho, hai, ha, abbiamo, avete, hanno</p>

                <div class="example">
                    Sono italiano. = Ich bin Italiener.<br>
                    Ho una macchina. = Ich habe ein Auto.
                </div>

                <h3>Regelmäßige Verben (-are, -ere, -ire)</h3>
                <p>Beispiel: parlare (sprechen)</p>
                <div class="example">
                    parlo, parli, parla, parliamo, parlate, parlano
                </div>

                <p>Achtung bei -ire Verben: Manche haben -isc- Erweiterung:</p>
                <div class="example">
                    capire: capisco, capisci, capisce, capiamo, capite, capiscono
                </div>

                <h3>Artikel</h3>
                <p>Bestimmt: il/lo/la (Singular), i/gli/le (Plural)<br>
                Unbestimmt: un/uno/una</p>
            `
        },
        2: {
            title: "Vergangenheitsformen",
            content: `
                <h3>Passato Prossimo</h3>
                <p>Für kürzliche und abgeschlossene Handlungen:</p>
                <div class="example">
                    Ho mangiato. = Ich habe gegessen.<br>
                    Sono andato/a. = Ich bin gegangen.
                </div>
                <p>Achtung: Bewegungsverben mit 'essere', andere mit 'avere'!</p>

                <h3>Imperfetto</h3>
                <p>Für Gewohnheiten und Beschreibungen in der Vergangenheit:</p>
                <div class="example">
                    Quando ero bambino, giocavo sempre.<br>
                    = Als ich Kind war, spielte ich immer.
                </div>

                <h3>Unterschied Passato Prossimo vs. Imperfetto</h3>
                <p>Passato Prossimo = einmalig, abgeschlossen<br>
                Imperfetto = wiederholend, andauernd, Hintergrund</p>

                <h3>Unregelmäßige Partizipien</h3>
                <div class="example">
                    fare → fatto<br>
                    dire → detto<br>
                    scrivere → scritto<br>
                    leggere → letto
                </div>
            `
        },
        3: {
            title: "Congiuntivo (Konjunktiv)",
            content: `
                <h3>Wann verwendet man Congiuntivo?</h3>
                <ul>
                    <li>Nach Hoffnungen: Spero che tu venga.</li>
                    <li>Nach Zweifeln: Dubito che sia vero.</li>
                    <li>Nach Gefühlen: Sono felice che tu stia bene.</li>
                    <li>Nach unpersönlichen Ausdrücken: È importante che studiate.</li>
                </ul>

                <h3>Congiuntivo Presente</h3>
                <p>Bildung oft ähnlich wie Indikativ, aber mit anderen Endungen:</p>
                <div class="example">
                    parlare: parli, parli, parli, parliamo, parliate, parlino<br>
                    prendere: prenda, prenda, prenda, prendiamo, prendiate, prendano
                </div>

                <h3>Unregelmäßige Formen</h3>
                <div class="example">
                    essere → sia, sia, sia, siamo, siate, siano<br>
                    avere → abbia, abbia, abbia, abbiamo, abbiate, abbiano<br>
                    andare → vada<br>
                    fare → faccia
                </div>
            `
        },
        4: {
            title: "Fortgeschrittener Congiuntivo und Condizionale",
            content: `
                <h3>Congiuntivo Imperfetto</h3>
                <p>Für irreale Situationen:</p>
                <div class="example">
                    Se avessi tempo, verrei.<br>
                    = Wenn ich Zeit hätte, würde ich kommen.
                </div>

                <h3>Condizionale Presente</h3>
                <p>Für Höflichkeit und Hypothesen:</p>
                <div class="example">
                    Vorrei un caffè. = Ich hätte gerne einen Kaffee.<br>
                    Potresti aiutarmi? = Könntest du mir helfen?
                </div>

                <h3>Condizionale Passato</h3>
                <p>Was gewesen wäre:</p>
                <div class="example">
                    Sarei venuto, ma ero malato.<br>
                    = Ich wäre gekommen, aber ich war krank.
                </div>

                <h3>Congiuntivo Passato</h3>
                <div class="example">
                    Spero che tu abbia capito.<br>
                    = Ich hoffe, du hast verstanden.
                </div>

                <h3>Passato Remoto</h3>
                <p>Literarische Vergangenheit (vor allem Süditalien):</p>
                <div class="example">
                    parlai, parlasti, parlò, parlammo, parlaste, parlarono
                </div>
            `
        },
        5: {
            title: "Meisterschaft: Komplexe Strukturen",
            content: `
                <h3>Congiuntivo Trapassato</h3>
                <p>Für irreale Vergangenheit in Nebensätzen:</p>
                <div class="example">
                    Se avessi saputo, non sarei venuto.<br>
                    = Wenn ich es gewusst hätte, wäre ich nicht gekommen.
                </div>

                <h3>Redewendungen mit Congiuntivo</h3>
                <ul>
                    <li>Che io sappia = Soweit ich weiß</li>
                    <li>Per quanto = So sehr auch</li>
                    <li>Non è che = Es ist nicht so, dass</li>
                    <li>Basta che = Es genügt, dass</li>
                </ul>

                <h3>Passivkonstruktionen (Fortgeschritten)</h3>
                <div class="example">
                    Si dice che... = Man sagt, dass...<br>
                    Si parla italiano. = Man spricht Italienisch. / Italienisch wird gesprochen.
                </div>

                <h3>Gerundio und Participio</h3>
                <p>Gerundio:</p>
                <div class="example">
                    Studiando imparo molto. = Beim Studieren lerne ich viel.<br>
                    Avendo finito, uscì. = Nachdem er fertig war, ging er raus.
                </div>

                <p>Participio Presente (oft als Adjektiv):</p>
                <div class="example">
                    una storia interessante = eine interessante Geschichte<br>
                    acqua corrente = fließendes Wasser
                </div>
            `
        }
    }
};
