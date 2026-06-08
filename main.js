/**
 * Cafe Blossom - メインJavaScriptファイル
 * 
 * ページの動き（ヘッダーの固定、ハンバーガーメニューの開閉、
 * およびスクロール時のふわっと浮き出るアニメーション）を制御します。
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. ヘッダーのスクロール制御
  // ==========================================
  const header = document.querySelector('.header');
  
  // 画面が少しでもスクロールされたら、ヘッダーに「scrolled」というクラスを付けて見た目を変えます
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ==========================================
  // 2. モバイル用ハンバーガーメニューの開閉
  // ==========================================
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // メニューボタンをクリックしたときの処理
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    
    // ボタンの「active」クラスを切り替え（三本線がバツ印に変わるアニメーション用）
    menuToggle.classList.toggle('active');
    // ナビゲーションメニューの「active」クラスを切り替え（メニューが横からスライドインする）
    navMenu.classList.toggle('active');
    
    // 音声読み上げなどのアクセシビリティ対応のための設定更新
    menuToggle.setAttribute('aria-expanded', !isExpanded);
  });

  // メニュー内のリンクをクリックしたときに、自動でメニューを閉じる処理
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ==========================================
  // 3. スクロール時のフェードインアニメーション
  // ==========================================
  // Intersection Observer（インターセクション オブザーバー）というAPIを使用します。
  // これは「指定した要素が画面内に入ってきたかどうか」を検知する最新の仕組みです。
  const fadeElements = document.querySelectorAll('.fade-in-trigger');

  // 画面への侵入判定時のオプション設定
  const observerOptions = {
    root: null,         // ブラウザの表示画面（ビューポート）を基準にする
    rootMargin: '0px',  // マージンなし
    threshold: 0.15     // 対象の要素が15%以上画面に入ったら検知する
  };

  // 検知したときに実行する処理
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      // 要素が画面に入ってきた場合
      if (entry.isIntersecting) {
        // 「appear」クラスを追加して、CSSアニメーションをトリガー（実行）する
        entry.target.classList.add('appear');
        // 一度表示されたら、何度もアニメーションしないように監視を解除する
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // すべての対象要素を監視リストに登録する
  fadeElements.forEach(element => {
    observer.observe(element);
  });
});
