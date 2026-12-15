import { useEffect, useState } from 'react';
import { Save, Loader2, Settings, Download, Plus, Trash2, ShieldCheck } from 'lucide-react';
import { api } from '@/lib/api';
import { PageHeader } from '@/components/AppShell';
import { Card, Badge } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { useToast } from '@/components/ui/feedback';

export default function SettingsPage() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [pct, setPct] = useState(20);
  const [types, setTypes] = useState([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const r = await api('/api/admin/settings');
        setPct(r.absence_warning_pct);
        setTypes(r.exam_types);
      } catch (e) { toast(e.message, 'error'); }
      finally { setLoading(false); }
    })();
  }, []);

  async function save() {
    setBusy(true);
    try {
      await api('/api/admin/settings', { method: 'PUT', body: { absence_warning_pct: Number(pct), exam_types: types } });
      toast('Đã lưu cấu hình');
    } catch (e) { toast(e.message, 'error'); }
    finally { setBusy(false); }
  }

  async function backup() {
    try {
      const r = await api('/api/admin/backup');
      toast(r.message || `Đã sao lưu: ${r.file}`);
    } catch (e) { toast(e.message, 'error'); }
  }

  if (loading) return <div className="grid place-items-center py-24 text-gray-400"><Loader2 className="animate-spin" /></div>;
  const total = types.reduce((a, t) => a + Number(t.weight || 0), 0);

  return (
    <>
      <PageHeader title="Cấu hình hệ thống" subtitle="Quy định chuyên cần, trọng số điểm và sao lưu dữ liệu"
        actions={<Button onClick={save} disabled={busy}>{busy ? <Loader2 className="animate-spin" /> : <Save />} Lưu cấu hình</Button>} />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900"><Settings className="size-4 text-green-600" /> Quy định chuyên cần</h3>
          <p className="mt-1 text-xs text-gray-500">Sinh viên vượt quá tỷ lệ vắng này sẽ bị đánh dấu cảnh báo đỏ (không đủ điều kiện dự thi).</p>
          <div className="mt-4 max-w-xs">
            <Label required>Tỷ lệ vắng tối đa (%)</Label>
            <Input type="number" min="1" max="50" value={pct} onChange={(e) => setPct(e.target.value)} />
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900"><ShieldCheck className="size-4 text-green-600" /> An toàn dữ liệu</h3>
          <p className="mt-1 text-xs text-gray-500">Sao lưu cơ sở dữ liệu SQLite ra thư mục <code>data/backups</code>.</p>
          <Button className="mt-4" variant="outline" onClick={backup}><Download /> Sao lưu ngay</Button>
        </Card>

        <Card className="p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Trọng số đầu điểm</h3>
              <p className="text-xs text-gray-500">Điểm học phần = tổng (điểm × trọng số) / tổng trọng số.</p>
            </div>
            <Badge variant={total === 100 ? 'ok' : 'warn'} className="tabular">Tổng {total}%</Badge>
          </div>
          <div className="mt-4 space-y-2">
            {types.map((t, i) => (
              <div key={t.key} className="flex flex-wrap items-center gap-2">
                <code className="w-12 rounded bg-gray-50 px-2 py-1 text-center text-xs font-bold text-green-700">{t.key}</code>
                <Input value={t.name} className="h-9 flex-1" onChange={(e) => setTypes((arr) => arr.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} />
                <div className="flex items-center gap-1">
                  <Input type="number" min="0" max="100" value={t.weight} className="h-9 w-24 text-center"
                    onChange={(e) => setTypes((arr) => arr.map((x, j) => j === i ? { ...x, weight: Number(e.target.value) } : x))} />
                  <span className="text-xs text-gray-400">%</span>
                </div>
                <Button size="icon" variant="ghost" className="text-red-400" onClick={() => setTypes((arr) => arr.filter((_, j) => j !== i))}><Trash2 /></Button>
              </div>
            ))}
          </div>
          <Button size="sm" variant="outline" className="mt-3" onClick={() => setTypes((arr) => [...arr, { key: 'TX' + (arr.length + 1), name: 'Đầu điểm mới', weight: 0 }])}>
            <Plus /> Thêm loại
          </Button>
        </Card>
      </div>
    </>
  );
}
