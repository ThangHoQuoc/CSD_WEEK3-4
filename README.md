# BFS vs Dijkstra Dataset Generation Tool

Research topic: Experimental Comparison of BFS and Dijkstra Algorithms on Different Graph Structures.

This repository currently contains the Java 17 project architecture only.

## Planned Scope

- Represent graphs using `Edge` objects.
- Generate random sparse and dense graphs.
- Support weighted and unweighted graph datasets.
- Export generated datasets to `.txt` files.

## Package Overview

- `edu.rbl.dataset.app`: application entry point.
- `edu.rbl.dataset.model`: graph domain objects.
- `edu.rbl.dataset.config`: dataset generation settings.
- `edu.rbl.dataset.generator`: graph generator contracts and generator types.
- `edu.rbl.dataset.export`: dataset export contracts and exporter types.
