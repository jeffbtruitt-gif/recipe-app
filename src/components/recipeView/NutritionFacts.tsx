import type { CSSProperties } from 'react';
import type { Nutrition } from '@/types/recipe';
import { ink, ink55, fontFamily } from './tokens';

// FDA daily values (2,000-calorie diet) used for the %DV column.
const DV = { fat: 78, sat: 20, chol: 300, sodium: 2300, carbs: 275, added: 50 };

function pct(value: number | undefined, dv: number) {
  return value == null ? '' : `${Math.round((value / dv) * 100)}%`;
}
function fmt(value: number | undefined, unit: string) {
  if (value == null) return '';
  const n = value >= 10 ? Math.round(value) : Math.round(value * 10) / 10;
  return `${n}${unit}`;
}

/** Classic "Nutrition Facts" panel. Only rendered when a recipe has
 *  `nutrition` data (recipe_recipes.nutrition jsonb). */
export default function NutritionFacts({ nutrition, padding }: { nutrition: Nutrition; padding: string }) {
  const n = nutrition;
  const thick: CSSProperties = { borderTop: `10px solid ${ink}` };
  const medium: CSSProperties = { borderTop: `5px solid ${ink}` };
  const row = (indent: number, label: string, bold: boolean, amount: string, dv: string) => (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        borderTop: `1px solid ${ink}`,
        padding: '3px 0',
        paddingLeft: indent,
        fontSize: 14,
      }}
    >
      <span>
        {bold ? <b>{label}</b> : label} {amount}
      </span>
      <b>{dv}</b>
    </div>
  );

  return (
    <div style={{ padding }}>
      <div
        style={{
          maxWidth: 320,
          border: `1.5px solid ${ink}`,
          padding: '8px 10px 10px',
          fontFamily,
          color: ink,
          background: '#fff',
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.01em' }}>Nutrition Facts</div>
        {n.servingsPerRecipe && (
          <div style={{ fontSize: 14, borderTop: `1px solid ${ink}`, marginTop: 4, paddingTop: 3 }}>
            {n.servingsPerRecipe} servings per recipe
          </div>
        )}
        {n.servingSize && (
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 700, paddingBottom: 3 }}>
            <span>Serving size</span>
            <span>{n.servingSize}</span>
          </div>
        )}
        <div style={{ ...thick, paddingTop: 2 }}>
          <div style={{ fontSize: 12, fontWeight: 700 }}>Amount per serving</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 800 }}>
            <span style={{ fontSize: 24 }}>Calories</span>
            <span style={{ fontSize: 32 }}>{n.calories ?? '—'}</span>
          </div>
        </div>
        <div style={{ ...medium, textAlign: 'right', fontSize: 12, fontWeight: 700, padding: '2px 0' }}>% Daily Value*</div>
        {row(0, 'Total Fat', true, fmt(n.totalFatG, 'g'), pct(n.totalFatG, DV.fat))}
        {row(16, 'Saturated Fat', false, fmt(n.saturatedFatG, 'g'), pct(n.saturatedFatG, DV.sat))}
        {row(0, 'Cholesterol', true, fmt(n.cholesterolMg, 'mg'), pct(n.cholesterolMg, DV.chol))}
        {row(0, 'Sodium', true, fmt(n.sodiumMg, 'mg'), pct(n.sodiumMg, DV.sodium))}
        {row(0, 'Total Carbohydrate', true, fmt(n.totalCarbsG, 'g'), pct(n.totalCarbsG, DV.carbs))}
        {row(16, 'Total Sugars', false, fmt(n.totalSugarsG, 'g'), '')}
        {n.addedSugarsG != null &&
          row(32, `Includes ${fmt(n.addedSugarsG, 'g')} Added Sugars`, false, '', pct(n.addedSugarsG, DV.added))}
        {row(0, 'Protein', true, fmt(n.proteinG, 'g'), '')}
        <div style={{ ...thick, marginTop: 2 }} />
        {n.alcohol && (
          <div style={{ fontSize: 14, fontWeight: 800, padding: '5px 0', borderBottom: `5px solid ${ink}` }}>
            ⚠ {n.alcohol}
          </div>
        )}
        <div style={{ fontSize: 10.5, lineHeight: 1.35, color: ink55, paddingTop: 5 }}>
          * The % Daily Value tells you how much a nutrient in a serving contributes to a daily diet. 2,000
          calories a day is used for general nutrition advice.
          {n.footnote && <> {n.footnote}</>}
        </div>
      </div>
    </div>
  );
}
