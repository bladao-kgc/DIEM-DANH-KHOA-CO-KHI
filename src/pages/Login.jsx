import { useState } from 'react';
import { GraduationCap, Eye, EyeOff, Loader2, ShieldCheck, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';

const ROLE_PRESETS = {
  teacher: { label: 'Giáo viên', icon: Users, user: 'gv.anh', pass: 'Gv@123456', hint: 'Giáo viên dùng tài khoản do quản trị cấp.' },
  student: { label: 'Sinh viên', icon: GraduationCap, user: 'CK24OT3301', pass: '123456', hint: 'Dùng mã sinh viên. Tài khoản do giáo viên cấp.' },
};

export default function Login() {
  const { login } = useAuth();
  const [role, setRole] = useState('teacher');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      await login(username.trim(), password);
    } catch (e) {
      setErr(e.message || 'Đăng nhập thất bại');
    } finally {
      setBusy(false);
    }
  }

  function fillDemo() {
    const p = ROLE_PRESETS[role];
    setUsername(p.user);
    setPassword(p.pass);
    setErr('');
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Cột trái — thương hiệu */}
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-green-500 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-40 size-[520px] rounded-full bg-white/10" />
        <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-64 rounded-full bg-white/10" />

        <div className="relative flex items-center gap-3 text-lg font-bold">
          <span className="grid size-11 place-items-center rounded-xl bg-white text-green-700 shadow">
            <GraduationCap className="size-6" />
          </span>
          <div className="leading-tight">
            Khoa Cơ khí
            <span className="block text-xs font-medium text-green-100">Điểm danh & Chấm điểm</span>
          </div>
        </div>

        <div className="relative max-w-lg">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight">
            Theo dõi chuyên cần &amp;<br /> điểm kiểm tra mỗi ngày
          </h1>
          <p className="mt-4 text-base text-green-50/90">
            Điểm danh theo buổi, tự động cộng trừ điểm tác phong và lưu điểm thi — sinh viên xem lại toàn bộ quá trình học tập của mình.
          </p>

          <ul className="mt-8 grid gap-3">
            {[
              ['Điểm danh tức thì', 'Đánh dấu Có mặt / Vắng / Có phép chỉ với một chạm.'],
              ['Điểm tác phong tự động', 'V trừ 1.0 — vắng có phép trừ 0.5 — vi phạm khác trừ 0.5.'],
              ['Cảnh báo đỏ — vàng', 'Màu đỏ khi vượt tỷ lệ vắng, màu vàng khi sắp vượt mức.'],
            ].map(([title, sub]) => (
              <li key={title} className="flex gap-3 rounded-xl bg-white/12 p-3.5 ring-1 ring-white/10">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/90 text-green-700">
                  <ShieldCheck className="size-4" />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-green-50/85">{sub}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-green-50/70">© {new Date().getFullYear()} Khoa Cơ khí · Bộ môn Cơ khí Chế tạo</p>
      </aside>

      {/* Cột phải — biểu mẫu */}
      <main className="flex items-center justify-center bg-white p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="mb-6 flex items-center gap-2 lg:hidden">
            <span className="grid size-9 place-items-center rounded-lg bg-green-600 text-white"><GraduationCap className="size-5" /></span>
            <b className="text-green-800">Khoa Cơ khí</b>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">Đăng nhập</h2>
          <p className="mt-1 text-sm text-gray-500">Chọn vai trò của bạn để tiếp tục.</p>

          <div role="tablist" aria-label="Vai trò" className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-green-100 bg-green-50 p-1">
            {Object.entries(ROLE_PRESETS).map(([key, p]) => {
              const on = role === key;
              const Icon = p.icon;
              return (
                <button key={key} type="button" role="tab" aria-selected={on}
                  onClick={() => { setRole(key); setErr(''); }}
                  className={`flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors ${on ? 'bg-green-600 text-white shadow-sm' : 'text-green-800 hover:bg-green-100'}`}>
                  <Icon className="size-4" />{p.label}
                </button>
              );
            })}
          </div>

          <form onSubmit={submit} className="mt-5" noValidate>
            <div className="mb-4">
              <Label htmlFor="username" required>{role === 'student' ? 'Mã sinh viên' : 'Tên đăng nhập'}</Label>
              <Input id="username" name="username" autoComplete="username" required
                placeholder={role === 'student' ? 'CK24OT3301' : 'gv.anh'}
                value={username} onChange={(e) => setUsername(e.target.value)}
                aria-invalid={Boolean(err)} />
            </div>

            <div className="mb-2">
              <Label htmlFor="password" required>Mật khẩu</Label>
              <div className="relative">
                <Input id="password" name="password" required autoComplete="current-password"
                  type={showPw ? 'text' : 'password'} placeholder="Nhập mật khẩu"
                  className="pr-10"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={Boolean(err)} aria-describedby={err ? 'login-err' : undefined} />
                <button type="button" onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute inset-y-0 right-0 grid w-10 place-items-center rounded-r-lg text-gray-400 hover:text-gray-700">
                  {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            {err && <p id="login-err" role="alert" className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">{err}</p>}

            <Button type="submit" size="lg" className="mt-4 w-full" disabled={busy}>
              {busy && <Loader2 className="animate-spin" />}
              {busy ? 'Đang đăng nhập…' : 'Đăng nhập'}
            </Button>
          </form>

          <div className="mt-5 rounded-xl border border-dashed border-green-300 bg-green-50/70 p-3 text-xs text-green-900">
            <p className="font-semibold">{ROLE_PRESETS[role].hint}</p>
            <p className="mt-1 text-green-800/80">
              Tài khoản mẫu: <b>{ROLE_PRESETS[role].user}</b> / <b>{ROLE_PRESETS[role].pass}</b>
            </p>
            <button type="button" onClick={fillDemo} className="mt-2 font-semibold text-green-700 underline underline-offset-2 hover:text-green-900">
              Điền tài khoản mẫu
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
