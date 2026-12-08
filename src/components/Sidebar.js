// ============================================================
// components/Sidebar.js: البحث + اختيار الحي + القايمة
// على الموبايل بيبقى panel تحت الخريطة وتفتحه وتقفله
// ============================================================
import SchoolList from "./SchoolList";

function Sidebar({
  query, onQueryChange, // كلمة البحث + دالة تغييرها
  district, onDistrictChange, // الحي المختار + دالة تغييره
  districts, counts, // أسماء الأحياء + عدد كل حي
  shown, onSelect, // المدارس بعد الفلتر + دالة الزوم
  loading, error, onRetry, // حالة التحميل
  mobile, open, onToggle, // سلوك الموبايل
}) {
  const className = `sidebar${mobile ? " sheet" : ""}${mobile && !open ? " collapsed" : ""}`;

  return (
    <aside className={className}>
      {/* زرار فتح وقفل الـ panel: بيظهر في الموبايل بس */}
      {mobile && (
        <button type="button" className="sheet-toggle" onClick={onToggle}>
          {open ? "▼ اقفل القايمة" : "▲ المدارس والبحث"}
        </button>
      )}

      {/* ---- المحتوى بيتخفي لما الـ panel يتقفل ---- */}
      {(!mobile || open) && (
        <div className="sidebar-body">
          {/* خانة البحث: value من الـ state = controlled input */}
          <input
            type="text"
            className="field"
            placeholder="ابحث باسم المدرسة..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />

          {/* dropdown الأحياء وجنب كل حي عدد مدارسه */}
          <select
            className="field"
            value={district}
            onChange={(e) => onDistrictChange(e.target.value)}
          >
            <option value="">كل الأحياء</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d} ({counts[d] || 0})
              </option>
            ))}
          </select>

          {/* حالات: تحميل / خطأ / القايمة */}
          {loading && <p className="muted">جاري تحميل المدارس...</p>}
          {error && (
            <div className="error-box">
              <p>{error}</p>
              <button type="button" onClick={onRetry}>حاول تاني</button>
            </div>
          )}
          {!loading && !error && (
            <>
              <h3>المدارس ({shown.length})</h3>
              <SchoolList schools={shown} onSelect={onSelect} />
            </>
          )}
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
