# CSD201 RBL: BFS vs Dijkstra Benchmark Report

| Dataset                   | Vertices   | Algorithm    | Avg Time(ms) | Visited Nodes | Proc Edges      | Avg Path Cost |
|---------------------------|------------|--------------|--------------|--------------|-----------------|--------------|
| small_sparse.txt          | 20         | BFS          | 0.0029       | 9            | 11              | 135.25       |
| small_sparse.txt          | 20         | Dijkstra     | 0.0032       | 9            | 11              | 133.50       |
| small_dense.txt           | 20         | BFS          | 0.0017       | 20           | 95              | 102.84       |
| small_dense.txt           | 20         | Dijkstra     | 0.0040       | 20           | 95              | 49.26        |
| medium_sparse.txt         | 100        | BFS          | 0.0093       | 82           | 164             | 251.27       |
| medium_sparse.txt         | 100        | Dijkstra     | 0.0130       | 82           | 164             | 238.68       |
| medium_dense.txt          | 100        | BFS          | 0.0707       | 100          | 2475            | 93.07        |
| medium_dense.txt          | 100        | Dijkstra     | 0.0453       | 100          | 2475            | 34.57        |
| large_sparse.txt          | 1000       | BFS          | 0.0005       | 5            | 4               | 91.25        |
| large_sparse.txt          | 1000       | Dijkstra     | 0.0016       | 5            | 4               | 91.25        |
| large_dense.txt           | 1000       | BFS          | 4.6316       | 1000         | 249750          | 84.62        |
| large_dense.txt           | 1000       | Dijkstra     | 6.1273       | 1000         | 249750          | 7.28         |
| unweighted_graph.txt      | 100        | BFS          | 0.0023       | 85           | 167             | 5.19         |
| unweighted_graph.txt      | 100        | Dijkstra     | 0.0034       | 85           | 167             | 5.19         |
| weighted_graph.txt        | 100        | BFS          | 0.0022       | 85           | 176             | 215.75       |
| weighted_graph.txt        | 100        | Dijkstra     | 0.0039       | 85           | 176             | 202.11       |
