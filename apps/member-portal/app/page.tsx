import { getProfile } from "@/lib/profile/getProfile";

export default async function Home() {
  const profile = await getProfile();

  return (
    <div>
      <h1>プロフィール取得テスト</h1>
      <dl>
        <div>
          <dt>displayName</dt>
          <dd className="ml-4">{profile.displayName}</dd>
        </div>
        <div>
          <dt>email</dt>
          <dd className="ml-4">{profile.email}</dd>
        </div>
        <div>
          <dt>bio</dt>
          <dd className="ml-4">{profile.bio ?? "未設定"}</dd>
        </div>
      </dl>
    </div>
  );
}
