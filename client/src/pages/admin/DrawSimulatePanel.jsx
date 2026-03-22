import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

export default function DrawSimulatePanel({ result, onPublish, publishing }) {
  if (!result) return null;
  const { draw, winnerPreviews = [] } = result;

  return (
    <Card className="border-emerald-500/30 bg-emerald-500/5 flex flex-col gap-5">
      <div>
        <p className="text-emerald-400 font-semibold mb-1">Simulation Complete</p>
        <p className="text-gray-400 text-sm">Review the result before publishing.</p>
      </div>

      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Drawn Numbers</p>
        <div className="flex flex-wrap gap-2">
          {draw.drawnNumbers.map(n => (
            <span key={n} className="w-9 h-9 flex items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 font-bold text-sm">
              {n}
            </span>
          ))}
        </div>
      </div>

      {winnerPreviews.length > 0 ? (
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Preview Winners ({winnerPreviews.length})</p>
          <div className="flex flex-col gap-2">
            {winnerPreviews.map((w, i) => (
              <div key={i} className="flex items-center justify-between bg-gray-800 rounded-lg px-4 py-2 text-sm">
                <span className="text-gray-300">User ID: {String(w.userId).slice(-6)}</span>
                <span className="text-emerald-400 font-medium">{w.matchType}-match</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-gray-400 text-sm">No winners this draw.</p>
      )}

      <Button onClick={() => onPublish(draw._id)} loading={publishing} disabled={publishing}>
        Publish This Draw
      </Button>
    </Card>
  );
}
