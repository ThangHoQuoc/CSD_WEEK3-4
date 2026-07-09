package edu.rbl.dataset.model;

import java.util.ArrayList;
import java.util.List;

public class Graph {
    private final int numVertices;
    private final List<List<Edge>> adjacencyList;

    public Graph(int numVertices) {
        this.numVertices = numVertices;
        this.adjacencyList = new ArrayList<>(numVertices);
        for (int i = 0; i < numVertices; i++) {
            this.adjacencyList.add(new ArrayList<>());
        }
    }

    public void addEdge(Edge edge) {
        int u = edge.getSource();
        if (u >= 0 && u < numVertices) {
            adjacencyList.get(u).add(edge);
        }
    }

    public int getNumVertices() {
        return numVertices;
    }

    public List<Edge> getNeighbors(int vertex) {
        if (vertex >= 0 && vertex < numVertices) {
            return adjacencyList.get(vertex);
        }
        return new ArrayList<>();
    }

    public List<List<Edge>> getAdjacencyList() {
        return adjacencyList;
    }
}
