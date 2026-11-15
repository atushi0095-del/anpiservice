export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <article className="legal-content">
        <a href="/" className="back-link">
          ここシェアへ戻る
        </a>
        <h1>プライバシーポリシー</h1>
        <p>
          ここシェア（以下「本アプリ」）のプライバシーポリシーは、次のページに移しました。現在の内容は、こちらでご確認ください。
        </p>
        <p>
          <a href="https://ajuworks.github.io/privacy/kokoshare/">https://ajuworks.github.io/privacy/kokoshare/</a>
        </p>
        <p>
          このページに以前掲載していた内容（2026年10月10日版）には、Android版の広告と位置の記録について、実際の動作と異なる記述がありました。
          Android版は Google AdMob の広告を表示します。また、位置を添えて安否を記録すると、その座標と地図リンクが端末内の記録に保存される場合があります。
          詳しくは上のページをご覧ください。
        </p>

        <h2>Web版について</h2>
        <p>
          Web版でも、位置を添えて安否を記録すると、その座標と地図リンクがブラウザの中の記録（最大30件）に保存されます。
          この記録は運営者のサーバーへは送りません。「データを初期化する」またはブラウザのサイトデータの削除で消えます。
        </p>
        <p>
          Web版の画面配信にはVercelを利用しています。Web版の取得時に、IPアドレス、利用日時、端末・ブラウザ情報などの通信ログが配信事業者で扱われる場合があります。
        </p>

        <h2>お問い合わせ</h2>
        <p>本アプリに関するお問い合わせは、Google Playのストア掲載情報に記載する連絡先から受け付けます。</p>

        <p className="legal-updated">最終更新日: 2026年11月15日</p>
      </article>
    </main>
  );
}
