import React from 'react';
import './index.css';
import './App.scss';

export const goodsFromServer = [
  'Dumplings',
  'Carrot',
  'Eggs',
  'Ice cream',
  'Apple',
  'Bread',
  'Fish',
  'Honey',
  'Jam',
  'Garlic',
];

export const App: React.FC = () => {
  return (
    <section className="p-8">
      <div className="flex flex-wrap gap-2 mb-6">
        <button type="button" className="btn btn-info btn-outline">
          Sort alphabetically
        </button>
        <button type="button" className="btn btn-success btn-outline">
          Sort by length
        </button>
        <button type="button" className="btn btn-warning btn-outline">
          Reverse
        </button>
        <button type="button" className="btn btn-error btn-outline">
          Reset
        </button>
      </div>

      <ul className="list-disc list-inside space-y-1">
        <li data-cy="Good">Dumplings</li>
        <li data-cy="Good">Carrot</li>
        <li data-cy="Good">Eggs</li>
        <li data-cy="Good">Ice cream</li>
        <li data-cy="Good">Apple</li>
        <li data-cy="Good">...</li>
      </ul>
    </section>
  );
};
