export const topics = [
  {
    title: 'Wejście do aplikacji',
    icon: '↗',
    steps: [
      [
        'Zaloguj się',
        'Otwórz panel i użyj konta Google, które ma dostęp do studia.',
        'login',
        'Zaloguj się przez Google',
      ],
      [
        'Poczekaj na otwarcie',
        'Logo i animowany pasek oznaczają ładowanie. Przy błędzie wybierz „Spróbuj ponownie”.',
        'loading',
        'Spróbuj ponownie',
      ],
      [
        'Poznaj dolne menu',
        'Start to podsumowanie, Nowe otwiera kreator, a Więcej prowadzi do historii, wejść i konta. Przed Odśwież zapisz formularz.',
        'home',
        'Nowe',
      ],
    ],
  },
  {
    title: 'Ogłoszenie i wizytówka',
    icon: '▤',
    steps: [
      [
        'Wybierz, co pokazujesz',
        'Ogłoszenie to aktualne wydarzenie lub informacja. Wizytówka to stała prezentacja studia, bez zapisów i daty ważności.',
        'board',
        'Widoczne',
      ],
      [
        'Pokaż oba elementy',
        'Przełącznik wizytówki określa, czy widać ją obok ogłoszenia. Ogłoszenie znajduje się nad wizytówką.',
        'board',
        'Wizytówka · Widoczne',
      ],
      [
        'Potwierdź zdjęcie z tablicy',
        'Odznacz widoczność ogłoszenia. W oknie potwierdzenia Anuluj zostawia treść na tablicy. Potwierdzenie zdejmuje ogłoszenie i zachowuje je w historii.',
        'confirm',
        'Zdejmij ogłoszenie',
      ],
      [
        'Dodaj kolejne ogłoszenie',
        'Po zdjęciu wpisu zobaczysz „+ Dodaj nowe ogłoszenie”. Żaden szkic ani starszy wpis nie pojawia się sam. Znajdziesz je w Więcej → Historia.',
        'empty',
        '+ Dodaj nowe ogłoszenie',
      ],
      [
        'Po zakończeniu ogłoszenia',
        'Gdy ogłoszenie wygaśnie lub zdejmiesz je z tablicy, wizytówka pojawi się automatycznie, także jeśli wcześniej była odznaczona.',
        'business',
        'Zobacz wizytówkę',
      ],
    ],
  },
  {
    title: 'Nowe ogłoszenie',
    icon: '+',
    steps: [
      [
        'Otwórz kreator',
        'Na ekranie Start wybierz Nowe w dolnym menu albo przycisk pod kartami.',
        'home',
        '+ Dodaj nowe ogłoszenie',
      ],
      [
        'Tytuł i opis',
        'Wpisz tytuł. Opis dodaj, jeśli chcesz przekazać więcej informacji.',
        'form',
        'Tytuł',
        ['Tytuł', 'Opis (opcjonalnie)'],
      ],
      [
        'Termin i cena',
        'W części Kiedy wpisz dzień i godzinę. Możesz dodać nazwę zajęć, czas trwania i cenę.',
        'form',
        'Kiedy',
        ['Kiedy', 'Nazwa zajęć', 'Czas trwania', 'Cena'],
      ],
      [
        'Ważność ogłoszenia',
        'Ważne do jest opcjonalne. Ogłoszenie wygasa z końcem wybranego dnia w Polsce. Bez tej daty pozostaje do zdjęcia z tablicy.',
        'form',
        'Ważne do (opcjonalnie)',
        ['Ważne do (opcjonalnie)'],
      ],
      [
        'Włącz odpowiedzi',
        'W Zapisy klientek wybierz, czy pokazujesz przyciski odpowiedzi i czy prosisz o imię.',
        'signup',
        'Zapisy klientek',
      ],
      [
        'Zapisz lub opublikuj',
        'Zapisz szkic zachowuje wpis poza tablicą. Opublikuj pokazuje go klientkom. Przy kolejnym aktywnym ogłoszeniu potwierdzasz zastąpienie poprzedniego.',
        'publish',
        'Opublikuj',
      ],
    ],
  },
  {
    title: 'Terminy i grafik',
    icon: '▦',
    steps: [
      [
        'Dodaj pojedyncze terminy',
        'Domyślnie masz jeden pusty termin. Dodaj kolejny wiersz, jeśli potrzebujesz więcej terminów.',
        'schedule',
        'Dodaj kolejny termin',
      ],
      [
        'Przełącz na tydzień',
        'Wybierz Grafik tygodniowy, a następnie dni, w których odbywają się zajęcia.',
        'schedule',
        'Grafik tygodniowy',
      ],
      [
        'Kilka zajęć jednego dnia',
        'Dodaj kolejny wiersz w wybranym dniu. Godziny wpisuj w formacie 24-godzinnym, np. 17:30.',
        'schedule',
        'Dodaj zajęcia w tym dniu',
      ],
      [
        'Sprawdź wybrany tryb',
        'Oba tryby pamiętają swoje wiersze podczas edycji, ale zapisujesz tylko wybrany. „Idę” dotyczy całego ogłoszenia, nie jednej daty.',
        'schedule',
        'Pojedyncze terminy',
      ],
    ],
  },
  {
    title: 'Wygląd plakatu',
    icon: '◐',
    steps: [
      [
        'Wybierz tło',
        'W Wygląd i podgląd wybierz gotowe tło, własny kolor lub zdjęcie JPG, PNG albo WebP. Poczekaj na podgląd.',
        'poster',
        'Tło',
      ],
      [
        'Ustaw kolory tekstu',
        'Kolor nagłówka i treści ustawiasz osobno. Możesz też zmieniać pogrubienie. Kliknij próbkę na makiecie.',
        'poster',
        'Tekst',
      ],
      [
        'Dopasuj cenę',
        'Cena może być w kole lub jako tekst. Nazwa studia, podpisy i dni mają odcienie dobierane przez aplikację.',
        'poster',
        'Cena',
      ],
      [
        'Obejrzyj całość',
        'Dłuższy opis lub większy grafik zmienia wysokość plakatu. Lista jest wyśrodkowana, tabela zachowuje kolumny. Ten sam wygląd trafia na tablicę i obrazek.',
        'poster',
        'Wygląd i podgląd',
      ],
    ],
  },
  {
    title: 'WhatsApp i obrazek',
    icon: '↗',
    steps: [
      [
        'Otwórz udostępnianie',
        'W kreatorze Wyślij na WhatsApp najpierw zapisuje i publikuje ogłoszenie. Zamknięcie okna wysyłki nie cofa publikacji.',
        'share',
        'Wyślij na WhatsApp',
      ],
      [
        'Plakat i tekst',
        'W oknie Plakat i tekst wybierz udostępnianie. W oknie telefonu wybierz WhatsApp, odbiorczynię lub grupę i wyślij.',
        'share',
        'Udostępnij',
      ],
      [
        'Sprawdź wiadomość',
        'Powinny trafić do niej obrazek, tekst i link. Jeśli tekstu brakuje, rozwiń pomoc, skopiuj go i wklej do wiadomości.',
        'share',
        'Brakuje tekstu w WhatsAppie?',
      ],
      [
        'Możesz zapisać obrazek',
        'Zapisany plakat dołączysz ręcznie. Wysłany obrazek się nie zmienia, ale link ze starej wiadomości zawsze otwiera aktualną tablicę.',
        'poster',
        'Zapisz obrazek',
      ],
    ],
  },
  {
    title: 'Szkice i edycja',
    icon: '✎',
    steps: [
      [
        'Wróć do szkicu',
        'Otwórz Więcej → Historia → Szkice. Tu są też ogłoszenia zdjęte i zakończone. Szkice i zdjęte wpisy widzi tylko właścicielka.',
        'history',
        'Szkice',
      ],
      [
        'Otwórz szczegóły',
        'Na Start kliknij tytuł lub Zobacz ogłoszenie. Zobaczysz wykresy wejść i zapisów oraz podgląd plakatu.',
        'home',
        'Zobacz ogłoszenie',
      ],
      [
        'Popraw i zapisz',
        'Pod szczegółami wybierz Edytuj. Po poprawkach kliknij Zapisz zmiany. Aplikacja nie zapisuje każdej zmiany automatycznie.',
        'stats',
        'Edytuj',
      ],
      [
        'Użyj ponownie',
        'Ta opcja tworzy kopię do nowej publikacji. Zanim ją opublikujesz, sprawdź terminy i datę ważności.',
        'history',
        'Użyj ponownie',
      ],
    ],
  },
  {
    title: 'Wizytówka i konto',
    icon: '◇',
    steps: [
      [
        'Otwórz wizytówkę',
        'Na Start wybierz jej tytuł lub Zobacz wizytówkę. Otworzą się wejścia, podgląd i przyciski.',
        'business',
        'Zobacz wizytówkę',
      ],
      [
        'Edytuj wizytówkę',
        'Wybierz Edytuj pod szczegółami, zmień treść i wygląd, a potem Zapisz. Udostępnienie również zapisuje zmiany. W kreatorze przywrócisz wcześniejszą wersję; historia jest prywatna.',
        'business',
        'Edytuj',
      ],
      [
        'Zmień konto studia',
        'Więcej → Konto pozwala zmienić nazwę, logo i jego położenie oraz się wylogować.',
        'account',
        'Konto',
      ],
    ],
  },
  {
    title: 'Zapisy i statystyki',
    icon: '▥',
    steps: [
      [
        'Sprawdź odpowiedzi',
        'W ogłoszeniu wybierz Zobacz listę osób. Klientki nie widzą imion innych osób. Odwołanie zapisu zmniejsza liczbę „Idę”.',
        'signup',
        'Zobacz listę osób',
      ],
      [
        'Wejścia to nie osoby',
        'Łącznie i Ten tydzień liczą otwarcia tablicy. Zapisy to odpowiedzi „Idę”. Nie są to unikalne osoby ani wyświetlenia obrazka na WhatsAppie.',
        'stats',
        'Wejścia',
      ],
      [
        'Wybierz okres',
        'Więcej → Wejścia pokazuje wykresy tablicy, wizytówki i ogłoszeń: dziś, tydzień, miesiąc, rok oraz łącznie.',
        'stats',
        'Ten tydzień',
      ],
      [
        'Sprawdź świeżość danych',
        'Dane odświeżają się przy wejściu na ekran, powrocie do aplikacji i co 30 sekund w statystykach lub szczegółach. Przy błędzie widać oznaczenie ostatnio pobranych danych.',
        'stats',
        'Zobacz ogłoszenie',
      ],
    ],
  },
  {
    title: 'Widok klientki',
    icon: '✓',
    steps: [
      [
        'Otwórz link do tablicy',
        'Klientka czyta ogłoszenie i sprawdza termin. Nie zakłada konta ani nie otwiera panelu właścicielki.',
        'client',
        'Idę',
      ],
      [
        'Potwierdź odpowiedź',
        'Jeśli aplikacja poprosi, podaj imię i potwierdź. Studio może dopasować napisy na przyciskach. Odpowiedź zostaje zapamiętana w tej przeglądarce.',
        'form',
        'Potwierdź',
        ['Imię'],
      ],
      [
        'Odwołaj zapis',
        'Wróć na tę samą tablicę, w tej samej przeglądarce i na tym samym urządzeniu. Jeśli nie widzisz odpowiedzi, skontaktuj się ze studiem zamiast zapisywać się ponownie.',
        'client',
        'Odwołaj obecność',
      ],
      [
        'Potwierdź odwołanie',
        'W oknie „Odwołać obecność?” wybierz „Odwołaj obecność”. Dopiero potwierdzenie kończy odwołanie zapisu.',
        'cancel-attendance',
        'Odwołaj obecność',
      ],
    ],
  },
  {
    title: 'Gdy coś nie działa',
    icon: '?',
    steps: [
      [
        'Nie widać zmian?',
        'Najpierw zapisz formularz, potem wybierz Odśwież i otwórz ponownie tablicę. Jeśli zapis się nie udał, pozostań w formularzu, sprawdź połączenie i ponów zapis.',
        'loading',
        'Odśwież',
      ],
      [
        'Nie można opublikować?',
        'Sprawdź wymagane pola, termin i komunikat aplikacji. Data ważności jest opcjonalna. Przy zdjęciu sprawdź format i poczekaj na podgląd.',
        'form',
        'Opublikuj',
        ['Tytuł', 'Kiedy'],
      ],
      [
        'Nie ma przycisku Idę?',
        'Sprawdź, czy oglądasz aktualne ogłoszenie z włączonymi zapisami. Wizytówka ich nie ma. Zgłaszając błąd, podaj ekran, kroki i model telefonu; zasłoń dane klientek na zrzucie.',
        'signup',
        'Zapisy klientek',
      ],
    ],
  },
]
