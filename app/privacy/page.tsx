// プライバシーポリシー(/privacy)。
//
// SNStyping は管理者の共通基盤(k8s・アクセスログ・表示速度計測)をほとんど使わず、
// Vercel・Cloudflare Workers・GitHub で動く。そのため、他のサービスのように
// 「共通プライバシーポリシーに従う」とは書かず、ホスティング先と集める情報をここに全部書く。
// 共通プライバシーポリシー(COMMON_POLICY_URL)へは、開示請求の手数料とお問い合わせだけをリンクする。
//
// 実装と食い違わないように。とくに次を変えたら、ここも直す:
// - Cookie(lib/contribute/session.ts の SESSION_COOKIE と有効期限)
// - localStorage のキー(components/settings.ts・sound.ts・MobileGate.tsx・VersusGame.tsx)
// - Worker の observability(realtime/wrangler.jsonc。有効にするとログが残る)
// - 単語リストの申請で集めるもの(lib/sns/pipeline.js の取得件数と除外条件)
// - プレイ統計に記録するもの(realtime/stats.mjs)
//
// スマホ判定のゲート(MobileGate)はこのページを通す。ポリシーは誰でも読めないといけない。

import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'プライバシーポリシー | SNS Typing',
  description: 'SNS Typing のプライバシーポリシー',
};

const COMMON_POLICY_URL = 'https://highemerly.net/privacy.html';
const CONTACT_URL = 'https://highemerly.net/contact.html';

const STORAGE_KEYS: [string, string][] = [
  ['snstyping:name', 'オンライン対戦で入力した名前を記憶するため'],
  ['snstyping:proposal', 'オンライン対戦で前回提案したルールを記憶するため'],
  ['snstyping:romaji', 'ローマ字の方式の設定を記憶するため'],
  ['snstyping:input', '入力方式の設定を記憶するため'],
  ['snstyping:romajiguide', 'ローマ字のガイドの表示の設定を記憶するため'],
  ['snstyping:missflash', 'ミスしたときの表示効果の設定を記憶するため'],
  ['snstyping:sound', '効果音の設定を記憶するため'],
  ['snstyping:theme', '表示テーマの設定を記憶するため'],
  ['snstyping:mastodon', '結果を共有するときの Mastodon のサーバー名を記憶するため'],
  ['snstyping:mobile-override', 'スマートフォン向けの案内を飛ばしたことを記憶するため（ブラウザに関する情報を含みます）'],
];

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Purpose({ children }: { children: React.ReactNode }) {
  return <p className="legal-purpose">利用目的: {children}</p>;
}

export default function PrivacyPage() {
  return (
    <main className="app legal">
      <h1>プライバシーポリシー</h1>

      <p>
        SNStyping（以下「本サービス」）は、個人情報保護法をはじめとする関連法令を遵守し、本サービスを利用する全ての方（以下「ユーザー」）の個人情報を適切に取り扱います。そのために、以下のとおりプライバシーポリシーを定めます。本サービスの運営者を以下「管理者」といいます。
      </p>

      <h2>個人情報とは</h2>
      <p>
        本ポリシーにおける「個人情報」とは、個人情報保護法第2条第1項に定める個人情報を指します。例えば、氏名・メールアドレスなど、特定の個人を識別できる情報を指します。
      </p>
      <p>
        このほか、IPアドレスやブラウザに関する情報（User-Agent など）のように、それだけでは特定の個人を識別できない情報も、本ポリシーでは個人情報と同様に取り扱います。
      </p>

      <h2>収集する個人情報、その収集方法と利用目的</h2>
      <p>本サービスは、アカウントの登録やログインをしなくても利用できます。本サービスは、以下の情報を収集します。</p>

      <h3>HTTPアクセスによって収集する情報</h3>
      <Purpose>不正利用や攻撃への対処、パフォーマンスやサービスの安定性の確認と改善、技術的不具合の原因解析</Purpose>
      <p>収集する情報: HTTPアクセス時、以下の情報が、本サービスを提供するクラウドサービスによって処理されます。</p>
      <ul>
        <li>リクエスト日時</li>
        <li>IPアドレス</li>
        <li>リクエスト先URL</li>
        <li>ブラウザに関する情報（User-Agent など）</li>
      </ul>
      <p>
        画面とサーバーの処理（snstyping.piyo.me）は Vercel, Inc. のサービスで提供しており、そのログは1時間で消去されます。対戦サーバー（realtime-snstyping.piyo.me）は Cloudflare, Inc. のサービスで提供しており、アクセスのログは保存しません。
      </p>

      <h3>オンライン対戦で入力する名前</h3>
      <Purpose>対戦相手と観戦者への表示、公開ルームの一覧への表示</Purpose>
      <p>収集する情報: オンライン対戦の部屋に参加するときに入力する名前（20文字まで）を収集します。</p>
      <p>
        名前は、同じ部屋の対戦相手と観戦者に表示されます。「部屋を公開する」を選んだ部屋では、公開ルームの一覧にも表示され、誰でも見ることができます。名前は部屋が開いている間だけ対戦サーバーに保持し、部屋が閉じたあとは保存しません。
      </p>

      <h3>単語リストへの申請で収集する情報</h3>
      <Purpose>申請したユーザーの本人確認、単語リストの作成と公開、申請内容の確認</Purpose>
      <p>収集する情報: ユーザーが自分の Mastodon の投稿を単語リストとして申請するとき、以下の情報を収集します。</p>
      <ul>
        <li>Mastodon のアカウント（@example@server など）と表示名</li>
        <li>本人確認のために、本サービスの Bot アカウント宛てに投稿していただいた内容</li>
        <li>誰でも見られる投稿（公開・未収載）のうち新しいもの（初期設定では50件。返信・ブースト・注意書き付きの投稿は除きます）</li>
        <li>ユーザーが手直ししたふりがなと、単語リストの名前</li>
      </ul>
      <p>
        本人確認と投稿の取得は、ユーザーが申請の操作をしている間だけ行い、本サービスのサーバーには保存しません。本人確認の結果は、30分間有効な Cookie に保持します。
      </p>
      <p>
        申請した内容は、アカウントと一緒に、GitHub, Inc. の公開リポジトリ（snstyping-dict）への申請として送信され、申請した時点で誰でも見ることができるようになります。
      </p>
      <p>
        単語リストは、本人確認のうえで削除を申請できます。削除すると本サービスでの配信は止まりますが、公開リポジトリの履歴には残り、完全に消去することはできません。
      </p>

      <h3>プレイ統計として収集する情報</h3>
      <Purpose>利用状況の把握、サービスの改善、技術的不具合の調査</Purpose>
      <p>
        収集する情報: ゲームを1回遊ぶごとに、遊び方（ソロ・ゴースト・オンライン）、ルール、単語リスト、日付ごとの回数を記録します。ユーザーやブラウザを識別する情報は含みません。記録した回数は、プレイ統計のページで誰でも見られます。
      </p>
      <p>
        Mastodon の投稿から作った単語リストは、アカウント（@example@server）がそのまま単語リストの名前になるため、プレイ統計にもアカウントが含まれます。
      </p>

      <h2>Cookieとブラウザ内の保存領域の使用</h2>
      <p>単語リストへの申請のために、以下の Cookie を使用します。それ以外の機能では Cookie を使用しません。</p>
      <div className="legal-table-wrap">
        <table className="legal-table">
          <caption className="sr-only">本サービスが使用するCookieの一覧</caption>
          <thead>
            <tr>
              <th scope="col">Cookie名</th>
              <th scope="col">目的</th>
              <th scope="col">有効期限</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">contribute_session</th>
              <td>単語リストを申請するユーザーの本人確認の結果を保持するため</td>
              <td>30分間</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>広告・ユーザーのトラッキングの目的でCookieは使用しません。サードパーティーCookieは使用しません。</p>
      <p>
        Cookieのほか、以下の用途で、ブラウザ内の保存領域（localStorage）に情報を保存します。これらは保存されているだけでは本サービスのサーバーへ送信されません。
      </p>
      <div className="legal-table-wrap">
        <table className="legal-table">
          <caption className="sr-only">本サービスがブラウザ内の保存領域に保存する情報の一覧</caption>
          <thead>
            <tr>
              <th scope="col">キー</th>
              <th scope="col">目的</th>
            </tr>
          </thead>
          <tbody>
            {STORAGE_KEYS.map(([key, purpose]) => (
              <tr key={key}>
                <th scope="row">{key}</th>
                <td>{purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>外部サービスへの情報提供</h2>

      <h3>Vercel, Inc.</h3>
      <p>
        本サービスの画面とサーバーの処理に利用しています。HTTPアクセスによって収集する情報を処理します。Vercel のプライバシーポリシーもご参照ください。{' '}
        <Ext href="https://vercel.com/legal/privacy-policy">https://vercel.com/legal/privacy-policy</Ext>
      </p>

      <h3>Cloudflare, Inc.</h3>
      <p>
        オンライン対戦のサーバーとプレイ統計の記録に利用しています。オンライン対戦で入力する名前とプレイ統計を処理します。Cloudflare のプライバシーポリシーもご参照ください。{' '}
        <Ext href="https://www.cloudflare.com/privacypolicy/">https://www.cloudflare.com/privacypolicy/</Ext>
      </p>

      <h3>GitHub, Inc.</h3>
      <p>
        単語リストとゴーストの配信、および単語リストへの申請の公開に利用しています。単語リストやゴーストを読み込むとき、ユーザーのブラウザが GitHub のサーバーへ直接接続するため、GitHub にはIPアドレスなどが送信されます。GitHub のプライバシーポリシーもご参照ください。{' '}
        <Ext href="https://docs.github.com/ja/site-policy/privacy-policies/github-general-privacy-statement">
          https://docs.github.com/ja/site-policy/privacy-policies/github-general-privacy-statement
        </Ext>
      </p>

      <h3>Mastodon のサーバー</h3>
      <p>
        単語リストへの申請のときに限り、ユーザーのアカウントがあるサーバーから、誰でも見られる投稿を取得します。本人確認のときは、Bot アカウントのあるサーバー（handon.club）で、Bot 宛ての投稿を確認します。
      </p>

      <h3>結果の共有</h3>
      <p>
        結果の共有ボタンを押した場合に限り、共有する本文を含むURLを開きます（X、または選んだ Mastodon のサーバー）。この時点では投稿されず、移動先で内容を確認したうえでユーザー自身が投稿します。
      </p>

      <p>
        なお、米国の事業者には米国の法令が適用されることがあります。米国の個人情報保護制度については、個人情報保護委員会のウェブサイトをご参照ください。
      </p>

      <h2>第三者への提供</h2>
      <p>ユーザーの同意なく第三者に個人情報を提供することはありません。ただし以下の場合を除きます。</p>
      <ul>
        <li>人の生命・身体・財産の保護のために必要で、本人の同意を得ることが困難なとき</li>
        <li>公衆衛生・児童の健全育成のために必要で、本人の同意を得ることが困難なとき</li>
        <li>
          国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行するため協力が必要な場合であって、本人の同意を得ることにより当該事務の遂行に支障を及ぼすおそれがあるとき
        </li>
        <li>個人情報保護法その他の法令で認められるとき</li>
      </ul>
      <p>単語リストへの申請は、ユーザーが内容を確認し、公開されることに同意したうえで送信するものです。</p>

      <h2>プライバシー保護、セキュリティ対策</h2>
      <p>
        本サービスの管理者は、取り扱う個人情報の漏えい・滅失・毀損を防止し、安全に管理するため、必要かつ適切な安全管理措置を講じるものとします。以下はその一例です。
      </p>
      <ul>
        <li>全ての通信はHTTPSで暗号化します</li>
        <li>本サービスのサーバーには、ユーザーごとの情報を保存しない作りにしています</li>
        <li>
          単語リストへの申請の本人確認では、Mastodon のサーバー間で確認された送信者をもとに本人を確認し、パスワードや認証トークンは受け取りません
        </li>
        <li>本人確認の Cookie は、ブラウザ上のスクリプトから読み取れない形式（httpOnly）で発行します</li>
        <li>単語リストへの申請は、管理者が内容を確認してから本サービスで配信します</li>
      </ul>

      <h2>ユーザーの権利</h2>
      <p>ユーザーは以下の権利を有します。</p>
      <ul>
        <li>個人情報の開示請求</li>
        <li>個人情報の訂正・削除</li>
        <li>利用停止</li>
      </ul>
      <p>
        本サービスの管理者は、ユーザーがこれらの権利を行使した場合、法令に従い遅滞なく対応します。ただし、本サービスは、単語リストへの申請を除き、ユーザーのアカウントを持たないため、ご本人の情報であることを確認できず、対応できない場合があります。
      </p>
      <p>
        単語リストの削除は、サービス内の「<Link href="/contribute/delete">自分の辞書を削除する</Link>」から申請できます。
      </p>
      <p>
        開示請求の手数料などの取扱いは、「<Ext href={COMMON_POLICY_URL}>共通プライバシーポリシー</Ext>」をご覧ください。
      </p>

      <h2>プライバシーポリシーの変更</h2>
      <p>本ポリシーは変更されることがあります。重要な変更がある場合は、事前にサービス上でお知らせします。</p>

      <h2>お問い合わせ</h2>
      <p>
        ユーザーの権利の行使、プライバシーに関する苦情やお問い合わせは、サービス内の機能（単語リストの削除の申請など）または
        <Ext href={CONTACT_URL}>こちら</Ext>
        からご連絡ください。
      </p>

      <p className="legal-date">制定日：2026年12月8日</p>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
        <Link className="settings-link" style={{ margin: 0 }} href="/">
          ← ホームへ
        </Link>
      </div>
    </main>
  );
}
