# Dataset Description

## Experimental Comparison of BFS and Dijkstra Algorithms on Different Graph Structures

### 1. Dataset Purpose

The purpose of this dataset is to support an experimental comparison between Breadth-First Search (BFS) and Dijkstra's algorithm under different graph structures. The dataset is designed for a Data Structures and Algorithms research-based learning project, with emphasis on observing how graph density, graph size, and edge weighting affect algorithmic behavior.

BFS is commonly applied to unweighted graphs where each edge is treated as having equal cost. Dijkstra's algorithm is designed for weighted graphs with non-negative edge weights. By generating graph datasets with controlled structural properties, the project can compare the two algorithms in terms of execution time, traversal behavior, shortest-path computation, and scalability.

### 2. Dataset Generation Process

The datasets are generated programmatically using a Java-based dataset generation tool. Each graph is represented as a collection of `Edge` objects, where each edge stores a source vertex, a destination vertex, and a weight value.

The generation process follows these steps:

1. Define the number of vertices for the target graph size.
2. Define the number of edges according to the graph category, such as sparse or dense.
3. Randomly generate source and destination vertices for each edge.
4. Reject self-loops, meaning edges where the source and destination are the same vertex.
5. Reject duplicate directed edges to preserve the intended edge count.
6. Assign edge weights depending on the graph type:
   - Weighted graphs use random integer weights from `1` to `100`.
   - Unweighted graphs use a default weight of `1` for every edge.
7. Export the generated graph to a text file inside the `datasets` directory.

This controlled generation process ensures that the datasets are random while still satisfying the structural requirements needed for benchmarking.

### 3. Dataset Categories

The dataset collection is divided into graph categories based on size, density, and weight type.

Size-based datasets:

- `small_sparse.txt`
- `small_dense.txt`
- `medium_sparse.txt`
- `medium_dense.txt`
- `large_sparse.txt`
- `large_dense.txt`

Weight-based datasets:

- `weighted_graph.txt`
- `unweighted_graph.txt`

Sparse graphs contain a relatively small number of edges compared with the number of possible edges. These graphs are useful for evaluating algorithm performance when connectivity is limited and adjacency lists remain compact.

Dense graphs contain a larger fraction of the possible directed edges. These graphs are useful for observing how algorithms behave when the number of edge relaxations or neighbor inspections increases significantly.

Weighted graphs are intended mainly for Dijkstra's algorithm because edge costs influence the computed shortest paths. Unweighted graphs are intended mainly for BFS because all edges have equal cost.

### 4. Graph Formats

Each dataset is stored as a plain text file using an edge-list format.

The first line contains the number of vertices and the number of edges:

```txt
<number_of_vertices> <number_of_edges>
```

After a blank line, each following line represents one directed edge:

```txt
<from> <to> <weight>
```

For example:

```txt
20 40

7 6 83
11 13 13
8 13 84
```

In this format, `from` is the source vertex, `to` is the destination vertex, and `weight` is the edge cost. Vertex identifiers are represented as integers. The generated graphs are directed graphs because an edge from vertex `u` to vertex `v` does not automatically imply an edge from `v` to `u`.

### 5. Data Filtering Strategy

The dataset generation tool applies basic filtering rules to maintain graph validity and experimental consistency.

First, self-loops are removed during generation. A self-loop connects a vertex to itself and may introduce unnecessary cases that are not central to comparing BFS and Dijkstra's algorithm in this project.

Second, duplicate directed edges are rejected. This prevents repeated edges with the same source and destination from affecting traversal counts, shortest-path relaxation behavior, or edge-count measurements.

Third, all generated edge weights are positive integers. This is necessary because Dijkstra's algorithm assumes non-negative edge weights. The selected range of `1` to `100` provides variation in edge costs while avoiding invalid negative-weight cases.

Finally, unweighted graphs are represented using weight value `1` for all edges. This allows the same file format to be used for both weighted and unweighted datasets while preserving BFS compatibility.

### 6. Expected Usage in Benchmarking

The datasets are expected to be used as benchmark inputs for implementing and comparing BFS and Dijkstra's algorithm. Each algorithm should be executed on selected graph files, and measurements such as running time, number of visited vertices, number of processed edges, and memory usage may be recorded.

For BFS, the unweighted graph datasets are most appropriate because BFS assumes equal edge cost when computing shortest paths by number of edges. BFS can also be executed on weighted datasets by ignoring the weight column, but this should be clearly documented because the result will not represent weighted shortest paths.

For Dijkstra's algorithm, the weighted graph datasets are most appropriate because the algorithm uses edge weights to determine minimum-cost paths. Dijkstra's algorithm may also be executed on unweighted graphs, where all weights are equal to `1`, and the results can be compared with BFS for correctness and performance.

Sparse and dense datasets allow the experiment to evaluate scalability across different graph structures. Sparse graphs are expected to produce fewer edge inspections, while dense graphs are expected to increase computational workload. Small, medium, and large datasets allow the project to observe how algorithm performance changes as graph size increases.

Overall, this dataset collection provides a structured foundation for analyzing the practical performance differences between BFS and Dijkstra's algorithm in controlled graph environments.
