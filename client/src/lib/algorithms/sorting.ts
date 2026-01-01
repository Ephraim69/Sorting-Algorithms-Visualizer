// Shared Types for Visualization Steps
export type BarState = 'default' | 'compare' | 'swap' | 'sorted' | 'pivot';

export interface Step {
  array: number[];
  indices: {
    compared?: number[];
    swapped?: number[];
    sorted?: number[];
    pivot?: number;
  };
  description: string;
}

// Helper to clone array for steps
const clone = (arr: number[]) => [...arr];

// Bubble Sort Generator
export function* bubbleSort(arr: number[]): Generator<Step> {
  const array = clone(arr);
  const n = array.length;
  let sortedIndices: number[] = [];

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Compare step
      yield {
        array: clone(array),
        indices: {
          compared: [j, j + 1],
          sorted: [...sortedIndices],
        },
        description: `Comparing elements at indices ${j} (${array[j]}) and ${j + 1} (${array[j + 1]})`,
      };

      if (array[j] > array[j + 1]) {
        // Swap logic
        const temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;

        // Swap step
        yield {
          array: clone(array),
          indices: {
            swapped: [j, j + 1],
            sorted: [...sortedIndices],
          },
          description: `Swapping ${array[j]} and ${array[j + 1]} since ${array[j + 1]} < ${array[j]}`,
        };
      }
    }
    // Mark last element as sorted
    sortedIndices.push(n - i - 1);
    yield {
      array: clone(array),
      indices: {
        sorted: [...sortedIndices],
      },
      description: `Element at index ${n - i - 1} is now in its sorted position`,
    };
  }
  
  // Final sorted state
  yield {
    array: clone(array),
    indices: {
      sorted: array.map((_, idx) => idx),
    },
    description: "Array is fully sorted!",
  };
}

// Insertion Sort Generator
export function* insertionSort(arr: number[]): Generator<Step> {
  const array = clone(arr);
  const n = array.length;
  // First element is trivially sorted relative to itself
  let sortedIndices: number[] = [];

  for (let i = 1; i < n; i++) {
    let key = array[i];
    let j = i - 1;

    yield {
      array: clone(array),
      indices: {
        pivot: i,
        sorted: [...sortedIndices],
      },
      description: `Selected ${key} at index ${i} to insert into sorted portion`,
    };

    while (j >= 0 && array[j] > key) {
      yield {
        array: clone(array),
        indices: {
          compared: [j, j + 1],
          pivot: i, // Keep highlighting current element's original position or value context
          sorted: [...sortedIndices],
        },
        description: `Comparing ${key} with ${array[j]}`,
      };

      array[j + 1] = array[j];
      
      yield {
        array: clone(array),
        indices: {
          swapped: [j, j + 1],
          sorted: [...sortedIndices],
        },
        description: `Moved ${array[j]} to index ${j + 1}`,
      };

      j = j - 1;
    }
    array[j + 1] = key;
    
    // Add logic to track "sorted so far" more visually if desired, 
    // but for insertion sort, indices 0..i are sorted relative to each other.
    sortedIndices = Array.from({length: i + 1}, (_, k) => k);

    yield {
      array: clone(array),
      indices: {
        swapped: [j + 1], // Where it landed
        sorted: [...sortedIndices],
      },
      description: `Inserted ${key} at index ${j + 1}`,
    };
  }

  yield {
    array: clone(array),
    indices: {
      sorted: array.map((_, idx) => idx),
    },
    description: "Array is fully sorted!",
  };
}

// Selection Sort Generator
export function* selectionSort(arr: number[]): Generator<Step> {
  const array = clone(arr);
  const n = array.length;
  let sortedIndices: number[] = [];

  for (let i = 0; i < n; i++) {
    let minIdx = i;

    yield {
      array: clone(array),
      indices: {
        pivot: i,
        sorted: [...sortedIndices],
      },
      description: `Starting search for minimum from index ${i}`,
    };

    for (let j = i + 1; j < n; j++) {
      yield {
        array: clone(array),
        indices: {
          compared: [minIdx, j],
          pivot: i,
          sorted: [...sortedIndices],
        },
        description: `Comparing current minimum ${array[minIdx]} with ${array[j]}`,
      };

      if (array[j] < array[minIdx]) {
        minIdx = j;
        yield {
          array: clone(array),
          indices: {
            pivot: minIdx, // Highlight new min
            sorted: [...sortedIndices],
          },
          description: `Found new minimum: ${array[minIdx]} at index ${j}`,
        };
      }
    }

    if (minIdx !== i) {
      const temp = array[i];
      array[i] = array[minIdx];
      array[minIdx] = temp;

      yield {
        array: clone(array),
        indices: {
          swapped: [i, minIdx],
          sorted: [...sortedIndices],
        },
        description: `Swapped minimum ${array[i]} into correct position ${i}`,
      };
    }

    sortedIndices.push(i);
    yield {
      array: clone(array),
      indices: {
        sorted: [...sortedIndices],
      },
      description: `Index ${i} is now sorted`,
    };
  }

  yield {
    array: clone(array),
    indices: {
      sorted: array.map((_, idx) => idx),
    },
    description: "Array is fully sorted!",
  };
}
