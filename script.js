// بيانات التطبيق
let books = JSON.parse(localStorage.getItem('books')) || [];
let notes = JSON.parse(localStorage.getItem('notes')) || [];
let selectedText = '';

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    updateStats();
    loadSampleData();
    setupTextSelection();
});

// تحديث الإحصائيات
function updateStats() {
    document.getElementById('booksCount').textContent = books.length;
    document.getElementById('notesCount').textContent = notes.length;
}

// إظهار نافذة إضافة كتاب
function showAddBook() {
    document.getElementById('addBookModal').style.display = 'block';
    document.getElementById('bookTitle').value = '';
    document.getElementById('bookAuthor').value = '';
    document.getElementById('bookContent').value = '';
    document.getElementById('bookTitle').focus();
}

// إظهار نافذة إضافة ملاحظة
function showAddNote() {
    document.getElementById('addNoteModal').style.display = 'block';
    document.getElementById('noteTitle').value = '';
    document.getElementById('noteContent').value = '';
    document.getElementById('noteTitle').focus();
}

// إغلاق النوافذ
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// حفظ كتاب جديد
function saveBook() {
    const title = document.getElementById('bookTitle').value.trim();
    const author = document.getElementById('bookAuthor').value.trim();
    const content = document.getElementById('bookContent').value.trim();

    if (title && content) {
        const newBook = {
            id: Date.now(),
            title: title,
            author: author || 'مجهول',
            content: content,
            date: new Date().toLocaleDateString('ar-EG'),
            lastRead: new Date().toLocaleDateString('ar-EG')
        };

        books.push(newBook);
        localStorage.setItem('books', JSON.stringify(books));
        updateStats();
        closeModal('addBookModal');
        showMessage('تم إضافة الكتاب بنجاح! 📚');
    } else {
        showMessage('⚠️ يرجى إدخال عنوان ومحتوى للكتاب');
    }
}

// حفظ ملاحظة جديدة
function saveNote() {
    const title = document.getElementById('noteTitle').value.trim();
    const content = document.getElementById('noteContent').value.trim();

    if (title && content) {
        const newNote = {
            id: Date.now(),
            title: title,
            content: content,
            date: new Date().toLocaleDateString('ar-EG')
        };

        notes.push(newNote);
        localStorage.setItem('notes', JSON.stringify(notes));
        updateStats();
        closeModal('addNoteModal');
        showMessage('تم إضافة الملاحظة بنجاح! ✏️');
    } else {
        showMessage('⚠️ يرجى إدخال عنوان ومحتوى للملاحظة');
    }
}

// عرض المكتبة
function showLibrary() {
    const contentArea = document.getElementById('contentArea');
    
    if (books.length === 0) {
        contentArea.innerHTML = `
            <div class="empty-state">
                <span class="icon">📚</span>
                <h3>لا توجد كتب</h3>
                <p>أضف كتابك الأول لتبدأ القراءة</p>
            </div>
        `;
        return;
    }

    let html = '<h3 style="margin-bottom: 20px;">📚 مكتبتي</h3><div class="item-list">';
    
    books.forEach(book => {
        html += `
            <div class="item-card" onclick="openBook(${book.id})">
                <div class="item-title">${book.title}</div>
                <div class="item-content">${book.author}</div>
                <div class="item-meta">${book.date}</div>
            </div>
        `;
    });
    
    html += '</div>';
    contentArea.innerHTML = html;
}

// عرض الملاحظات
function showNotes() {
    const contentArea = document.getElementById('contentArea');
    
    if (notes.length === 0) {
        contentArea.innerHTML = `
            <div class="empty-state">
                <span class="icon">📝</span>
                <h3>لا توجد ملاحظات</h3>
                <p>أضف ملاحظتك الأولى</p>
            </div>
        `;
        return;
    }

    let html = '<h3 style="margin-bottom: 20px;">📝 ملاحظاتي</h3><div class="item-list">';
    
    notes.forEach(note => {
        const preview = note.content.length > 100 ? note.content.substring(0, 100) + '...' : note.content;
        html += `
            <div class="item-card">
                <div class="item-title">${note.title}</div>
                <div class="item-content">${preview}</div>
                <div class="item-meta">${note.date}</div>
            </div>
        `;
    });
    
    html += '</div>';
    contentArea.innerHTML = html;
}

// فتح كتاب للقراءة
function openBook(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    document.getElementById('readTitle').textContent = book.title;
    document.getElementById('readContent').textContent = book.content;
    document.getElementById('readModal').style.display = 'block';

    // تحديث وقت آخر قراءة
    book.lastRead = new Date().toLocaleDateString('ar-EG');
    localStorage.setItem('books', JSON.stringify(books));
}

// إعداد تحديد النص
function setupTextSelection() {
    document.addEventListener('mouseup', function() {
        const selection = window.getSelection();
        if (selection.toString().length > 0) {
            selectedText = selection.toString();
        }
    });
}

// نسخ النص المحدد
function copySelectedText() {
    if (selectedText) {
        navigator.clipboard.writeText(selectedText)
            .then(() => showMessage('تم نسخ النص إلى الحافظة ✅'))
            .catch(err => showMessage('❌ فشل في نسخ النص: ' + err));
    } else {
        showMessage('⚠️ يرجى تحديد نص لنسخه أولاً');
    }
}

// ترجمة النص المحدد
function translateSelectedText() {
    if (selectedText) {
        // محاكاة الترجمة - في التطبيق الحقيقي يمكن استخدام API
        showMessage(`🔤 النص المحدد للترجمة:\n"${selectedText}"\n\n(هذه ترجمة محاكاة - يمكن توصيلها بـ Google Translate)`);
        
        // مثال على استخدام API ترجمة (تعليق):
        // translateText(selectedText).then(translation => {
        //     showMessage(`النص المترجم:\n${translation}`);
        // });
    } else {
        showMessage('⚠️ يرجى تحديد نص لترجمته أولاً');
    }
}

// عرض رسائل
function showMessage(message) {
    alert(message);
}

// تحميل بيانات نموذجية
function loadSampleData() {
    if (books.length === 0) {
        const sampleBooks = [
            {
                id: 1,
                title: 'رواية البؤساء',
                author: 'فيكتور هوغو',
                content: 'كان جان فالجان رجلاً طيباً، لكن الظروف القاسية دفعته لارتكاب جريمة سرقة بسيطة، فحكم عليه بالسجن خمس سنوات. حاول الهرب عدة مرات، فزادت مدة سجنه إلى تسعة عشر عاماً. عندما أطلق سراحه، كان رجلاً مكسوراً، لا يجد من يمد له يد العون. ذهب إلى بيت الأسقف، الذي استقبله بحفاوة، وأعطاه مأوى وطعاماً. لكن جان فالجان سرق فضة الأسقف وهرب. أمسك به الدرك وأعادوه إلى بيت الأسقف. لكن الأسقف قال للدرك إنه هو الذي أعطى الفضّة لجان فالجان، بل وأعطاه شمعدانين فضيين أيضاً. هذه اللحظة غيرت حياة جان فالجان للأبد.',
                date: '2024-01-01',
                lastRead: '2024-01-01'
            },
            {
                id: 2,
                title: 'الأيام',
                author: 'طه حسين',
                content: 'كان طفلاً صغيراً يحب اللعب والمرح، لكن القدر كان يخبئ له مفاجأة قاسية. في إحدى الأيام، بينما كان يلعب مع أقرانه، أصيب في عينيه بمرض خطير. حاول والديه علاجه بكل الطرق، لكن دون جدوى. فقد الطفل بصره، وأصبح يعيش في عالم من الظلام. لكن هذا لم يمنعه من متابعة تعليمه. كان يذهب إلى الكتّاب، ويحفظ القرآن، ثم انتقل إلى الأزهر ليكمل دراسته. كان يواجه صعوبات كبيرة، لكن إصراره وعزيمته ساعداه على التغلب عليها. أصبح طه حسين أحد أعظم الأدباء في تاريخ الأدب العربي.',
                date: '2024-01-02',
                lastRead: '2024-01-02'
            }
        ];
        
        books = sampleBooks;
        localStorage.setItem('books', JSON.stringify(books));
        updateStats();
    }
}

// إغلاق النوافذ بالنقر خارجها
window.onclick = function(event) {
    const modals = document.getElementsByClassName('modal');
    for (let modal of modals) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }
}

// إغلاق النوافذ بالزر ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modals = document.getElementsByClassName('modal');
        for (let modal of modals) {
            modal.style.display = 'none';
        }
    }
});