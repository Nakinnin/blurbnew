"use client";

const STAR = "M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z";

function StarShape({ fill }: { fill: number }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={STAR} className="star-off" />
      {fill > 0 && <path d={STAR} className="star-on" style={fill < 1 ? { clipPath: "inset(0 50% 0 0)" } : undefined} />}
    </svg>
  );
}

const fillOf = (value: number, i: number) => Math.max(0, Math.min(1, value - i));

export function Stars({ value }: { value: number }) {
  return (
    <span className="stars" role="img" aria-label={`${value} จาก 5 ดาว`}>
      {[0, 1, 2, 3, 4].map((i) => <StarShape key={i} fill={fillOf(value, i)} />)}
    </span>
  );
}

/** แตะครึ่งซ้ายของดาวได้ครึ่งดาว ครึ่งขวาได้เต็มดวง */
export function StarInput({ value, onChange }: { value: number | null; onChange: (v: number | null) => void }) {
  return (
    <fieldset className="star-input">
      <legend>คะแนน <span className="hint">ไม่บังคับ</span></legend>
      <div className="star-row">
        <div className="star-hit">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="star-slot">
              <StarShape fill={fillOf(value ?? 0, i)} />
              {[i + 0.5, i + 1].map((v) => (
                <label key={v}>
                  <input type="radio" name="rating" checked={value === v} onChange={() => onChange(v)} aria-label={`${v} ดาว`} />
                </label>
              ))}
            </span>
          ))}
        </div>
        {value !== null && (
          <><output>{value}</output><button type="button" className="text-button" onClick={() => onChange(null)}>ล้าง</button></>
        )}
      </div>
    </fieldset>
  );
}
