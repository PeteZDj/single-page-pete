# Day 086 · Change desk

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=86) · [Open the app](https://petezdj.github.io/single-page-pete/days/086-change-desk/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/086-change-desk/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Find the fewest coins for a custom till. The build is complete when you can demonstrate this check in the browser. **For coins 1, 3 and 4, enter 6. Two 3s beat the greedy choice of 4,1,1.**

## Lesson overview

**Section 9 · Algorithms you can see.** Dynamic programming builds an optimal answer for each smaller amount before solving the target.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Change desk — desktop view](screenshots/desktop.webp)

![Change desk — phone layout](screenshots/mobile.webp)

![Change desk — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Fill costs for zero through six before reconstructing the chosen coins.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Target amount
 <input id="amount" min="0" step="1" type="number" value="6"/>
</label>
<button id="go">
 Make change
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Dynamic programming builds an optimal answer for each smaller amount before solving the target.

```js
const $ = id => document.getElementById(id);
// The predecessor coin explains how to reconstruct an actual answer after computing the optimal count.
const coins = [1, 3, 4];
$("go").onclick = () => {
  const n = $("amount").valueAsNumber;
  if (!Number.isInteger(n) || n < 0 || n > 500) {
    $("result").textContent = "Choose 0–500.";
    return;
  }
  const cost = Array(n + 1).fill(Infinity),
    chosen = [];
  cost[0] = 0;
  for (let total = 1; total <= n; total++) {
    for (const coin of coins) {
      if (coin <= total && cost[total - coin] + 1 < cost[total]) {
        cost[total] = cost[total - coin] + 1;
        chosen[total] = coin;
      }
    }
  }
  const used = [];
  for (let rest = n; rest > 0; rest -= chosen[rest]) used.push(chosen[rest]);
  $("result").textContent = cost[n] + " coins · " + used.join(" + ");
};

```

## Trace the result

The predecessor coin explains how to reconstruct an actual answer after computing the optimal count.

## Check your build

For coins 1, 3 and 4, enter 6. Two 3s beat the greedy choice of 4,1,1.

## Make it yours

Swap in coins 1, 4 and 5 and find a case where greedy loses.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
