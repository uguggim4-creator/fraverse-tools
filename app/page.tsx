import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-zinc-50 dark:bg-black">
      <main className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-white">
            Fraverse Tools
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400">
            도구 모음 - tools.fraverse.ai
          </p>
        </div>

        {user ? (
          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-lg p-8 space-y-4 border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-2xl font-semibold text-black dark:text-white">환영합니다!</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              로그인된 사용자: {user.email}
            </p>
            <div className="flex gap-4">
              <Link
                href={process.env.NEXT_PUBLIC_MAIN_APP_URL || 'https://fraverse.ai'}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                메인 사이트로 이동
              </Link>
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="px-4 py-2 bg-zinc-600 text-white rounded-lg hover:bg-zinc-700 transition"
                >
                  로그아웃
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-lg p-8 space-y-4 border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-2xl font-semibold text-black dark:text-white">로그인이 필요합니다</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              메인 사이트에서 로그인하면 자동으로 이 도구에도 접근할 수 있습니다.
            </p>
            <Link
              href={process.env.NEXT_PUBLIC_MAIN_APP_URL || 'https://fraverse.ai'}
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              메인 사이트로 이동
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:shadow-md transition bg-white dark:bg-zinc-900">
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">도구 1</h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              첫 번째 도구 설명
            </p>
          </div>
          <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:shadow-md transition bg-white dark:bg-zinc-900">
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">도구 2</h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              두 번째 도구 설명
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
