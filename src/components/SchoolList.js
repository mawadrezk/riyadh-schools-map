// ============================================================
// components/SchoolList.js: قايمة المدارس (props بس، من غير state)
// ============================================================
import { LIST_LIMIT } from "../config";

// props: schools = المدارس اللي هتتعرض، onSelect = دالة لما تدوس على مدرسة
function SchoolList({ schools, onSelect }) {
  // لو مفيش نتايج
  if (schools.length === 0) return <p className="muted">مفيش مدارس بالشروط دي</p>;

  return (
    <div>
      {/* map: صف لكل مدرسة، وkey = رقمها الفريد */}
      {schools.slice(0, LIST_LIMIT).map((s) => (
        <div key={s.id} className="school-row" onClick={() => onSelect(s)}>
          {s.name}
          <div className="school-district">{s.district}</div>
        </div>
      ))}
      {schools.length > LIST_LIMIT && (
        <p className="muted">بنعرض أول {LIST_LIMIT} من {schools.length}. استخدم البحث.</p>
      )}
    </div>
  );
}

export default SchoolList;
