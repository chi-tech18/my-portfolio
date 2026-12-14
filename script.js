// ===================================
// OPEN SHELF - MAIN JAVASCRIPT
// ===================================


// MOBILE NAVIGATION

const MenuButton = document.querySelector(".MenuButton");
const Navigation = document.querySelector(".Navigation");

if (MenuButton && Navigation) {
  MenuButton.addEventListener("click", function() {
    Navigation.classList.toggle("ShowNavigation");
  });
}


// BOOK SEARCH

const SearchInput = document.querySelector(".SearchInput");
const BookCards = document.querySelectorAll(".BookCard");

if (SearchInput) {
  
  SearchInput.addEventListener("input", function() {
    
    const SearchValue = SearchInput.value.toLowerCase();
    
    BookCards.forEach(function(Book) {
      
      const BookName = Book.querySelector("h3");
      
      const BookTitle = BookName ?
        BookName.textContent.toLowerCase() :
        "";
      
      Book.style.display = BookTitle.includes(SearchValue) ?
        "" :
        "none";
      
    });
    
  });
  
}


// CLOSE MOBILE NAVIGATION AFTER CLICKING A LINK

if (Navigation) {
  
  const NavigationLinks = Navigation.querySelectorAll("a");
  
  NavigationLinks.forEach(function(Link) {
    
    Link.addEventListener("click", function() {
      
      Navigation.classList.remove("ShowNavigation");
      
    });
    
  });
  
}


// CURRENT YEAR

const Copyright = document.querySelector(".Copyright");

if (Copyright) {
  
  Copyright.textContent =
    "© " + new Date().getFullYear() +
    " Open Shelf. All Rights Reserved.";
  
}

// ===================================
// BOOKS DATA
// ===================================

const AllBooks = [
  { Title:"Onyx Storm", Author:"Rebecca Yarros", Category:"Fantasy", Emoji:"🐉", About:"Dragons, war and impossible choices.", Kind:"Ebook + Audiobook", Color:"#e8f5e9" },
  { Title:"Fourth Wing", Author:"Rebecca Yarros", Category:"Fantasy", Emoji:"🐲", About:"Dragon riders. Deadly school.", Kind:"Ebook + Audiobook", Color:"#e3f2fd" },
  { Title:"Atomic Habits", Author:"James Clear", Category:"Self-Help", Emoji:"⚡", About:"Small habits, big results.", Kind:"Audiobook", Color:"#fce4ec" },
  { Title:"Purple Hibiscus", Author:"Chimamanda Ngozi Adichie", Category:"African", Emoji:"🌺", About:"A Nigerian classic. Family, freedom.", Kind:"Ebook + Audiobook", Color:"#e0f2f1" },
  { Title:"Things Fall Apart", Author:"Chinua Achebe", Category:"African", Emoji:"📖", About:"The book that put African stories on the world map.", Kind:"Ebook", Color:"#fff8e1" },
  { Title:"The Housemaid", Author:"Freida McFadden", Category:"Fiction", Emoji:"🏠", About:"The thriller everyone is talking about.", Kind:"Audiobook", Color:"#ede7f6" },
];

// ===================================
// MY SHELF - SAVE WITH LOCALSTORAGE
// ===================================

let MyShelf = JSON.parse(localStorage.getItem("OpenShelfBooks") || "[]");

const ShelfCount = document.querySelector(".ShelfCount");

function SaveShelf() {
  localStorage.setItem("OpenShelfBooks", JSON.stringify(MyShelf));
  if (ShelfCount) {
    ShelfCount.textContent = MyShelf.length;
  }
}

// ===================================
// SHOW BOOKS ON PAGE
// ===================================

const BookGrid = document.querySelector(".BookGrid");

function ShowBooks(ListToShow) {
  if (!BookGrid) return;

  BookGrid.innerHTML = "";

  ListToShow.forEach(function(Book) {
    const IsBorrowed = MyShelf.find(function(Item) {
      return Item.Title === Book.Title;
    });

    BookGrid.innerHTML += `
      <div class="BookCard">
        <div class="BookCover" style="background:${Book.Color}">${Book.Emoji}</div>
        <div class="BookInfo">
          <span class="Avail">✅ Available Now</span>
          <h3>${Book.Title}</h3>
          <p class="Author">${Book.Author} • ${Book.Category}</p>
          <p>${Book.About}</p>
          <button class="BorrowBtn" onclick="BorrowBook('${Book.Title}')">
            ${IsBorrowed ? "✓ In Your Shelf" : "Borrow Free"}
          </button>
          <button class="DetailBtn" onclick="ShowDetail('${Book.Title}')">View Details</button>
        </div>
      </div>
    `;
  });
}

// ===================================
// BORROW AND RETURN BOOK
// ===================================

function BorrowBook(Title) {
  const AlreadyThere = MyShelf.find(function(Item) {
    return Item.Title === Title;
  });

  if (!AlreadyThere) {
    const DueDate = new Date();
    DueDate.setDate(DueDate.getDate() + 14);

    MyShelf.push({ Title: Title, Due: DueDate.toDateString() });
    SaveShelf();
    alert("Borrowed: " + Title + "\nDue: " + DueDate.toDateString());
  }

  ShowBooks(AllBooks);
  ShowShelfPage();
  ShowAudioBooks();
}

function ReturnBook(Title) {
  MyShelf = MyShelf.filter(function(Item) {
    return Item.Title !== Title;
  });

  SaveShelf();
  ShowBooks(AllBooks);
  ShowShelfPage();
}

// ===================================
// SHOW SHELF PAGE
// ===================================

const ShelfList = document.querySelector(".ShelfList");

function ShowShelfPage() {
  if (!ShelfList) return;

  if (MyShelf.length === 0) {
    ShelfList.innerHTML = "<p>Your shelf is empty. Go borrow a book!</p>";
    return;
  }

  ShelfList.innerHTML = MyShelf.map(function(Item) {
    return `
      <div class="ShelfItem">
        📖 <b>${Item.Title}</b><br>
        <small>Due: ${Item.Due} • 
        <button onclick="ReturnBook('${Item.Title}')" style="border:none;background:none;color:red;font-weight:bold;cursor:pointer;">Return</button>
        </small>
      </div>
    `;
  }).join("");
}

// ===================================
// FILTER BUTTONS
// ===================================

function FilterBooks(Category) {
  if (Category === "All") {
    ShowBooks(AllBooks);
    return;
  }
  if (Category === "Audiobook") {
    ShowBooks(AllBooks.filter(function(Book) {
      return Book.Kind.includes("Audiobook");
    }));
    return;
  }
  ShowBooks(AllBooks.filter(function(Book) {
    return Book.Category === Category;
  }));
}

// ===================================
// BOOK DETAILS POPUP
// ===================================

const DetailModal = document.querySelector(".DetailModal");
const DetailBox = document.querySelector(".DetailBox");

function ShowDetail(Title) {
  const Book = AllBooks.find(function(Item) {
    return Item.Title === Title;
  });

  if (!Book || !DetailModal || !DetailBox) return;

  DetailBox.innerHTML = `
    <div style="text-align:center;font-size:65px;background:${Book.Color};padding:18px;border-radius:12px;">${Book.Emoji}</div>
    <h2 style="color:#425a45;margin-top:10px;">${Book.Title}</h2>
    <p style="color:#777;font-size:13px;">by ${Book.Author} • ${Book.Category} • ${Book.Kind}</p>
    <p style="font-size:14px;line-height:1.6;margin:10px 0;">${Book.About}<br><br><b>OpenShelf:</b> No card, No waitlist, Free ✅</p>
    <button class="BorrowBtn" onclick="BorrowBook('${Book.Title}');HideDetail();">Borrow Free</button>
    <button class="CloseBtn" onclick="HideDetail()">Close</button>
  `;

  DetailModal.style.display = "flex";
}

function HideDetail() {
  if (DetailModal) DetailModal.style.display = "none";
}

// ===================================
// AUDIOBOOKS
// ===================================

const AudioList = document.querySelector(".AudioList");

function ShowAudioBooks() {
  if (!AudioList) return;

  AudioList.innerHTML = "";

  AllBooks.filter(function(Book) {
    return Book.Kind.includes("Audiobook");
  }).forEach(function(Book) {
    AudioList.innerHTML += `
      <div class="AudioCard">
        <div class="AudioCover" style="background:${Book.Color}">${Book.Emoji}</div>
        <div style="flex:1"><b>${Book.Title}</b><br><small>${Book.Author} • Audiobook • Free</small></div>
        <button onclick="PlayAudio('${Book.Title}','${Book.Author}')">▶ Play</button>
      </div>
    `;
  });
}

// ===================================
// AUDIO PLAYER
// ===================================

const Player = document.querySelector(".Player");
const PlayerTitle = document.querySelector(".PlayerTitle");
const PlayerAuthor = document.querySelector(".PlayerAuthor");
const PlayBtn = document.querySelector(".PlayBtn");

let IsPlaying = false;

function PlayAudio(Title, Author) {
  if (!Player) return;
  Player.style.display = "flex";
  if (PlayerTitle) PlayerTitle.textContent = "🎧 " + Title;
  if (PlayerAuthor) PlayerAuthor.textContent = Author + " • OpenShelf Free";
  IsPlaying = true;
  if (PlayBtn) PlayBtn.textContent = "⏸ Pause";
}

function TogglePlay() {
  IsPlaying = !IsPlaying;
  if (PlayBtn) PlayBtn.textContent = IsPlaying ? "⏸ Pause" : "▶ Play";
}

function ClosePlayer() {
  if (Player) Player.style.display = "none";
}

// ===================================
// START THE APP
// ===================================

ShowBooks(AllBooks);
ShowAudioBooks();
ShowShelfPage();
SaveShelf();