package edu.rbl.dataset.model;

import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.nio.file.Path;

public class GraphLoader {

    public static Graph loadFromFile(Path filePath) throws IOException {
        try (BufferedReader reader = new BufferedReader(new FileReader(filePath.toFile()))) {
            String line;
            Graph graph = null;
            boolean firstLineParsed = false;

            while ((line = reader.readLine()) != null) {
                line = line.trim();
                if (line.isEmpty() || line.startsWith("#")) {
                    continue;
                }

                String[] parts = line.split("\\s+");
                if (!firstLineParsed) {
                    if (parts.length >= 2) {
                        int vertices = Integer.parseInt(parts[0]);
                        graph = new Graph(vertices);
                        firstLineParsed = true;
                    }
                } else {
                    if (parts.length >= 2) {
                        int src = Integer.parseInt(parts[0]);
                        int dest = Integer.parseInt(parts[1]);
                        int weight = 1;
                        if (parts.length >= 3) {
                            weight = Integer.parseInt(parts[2]);
                        }
                        if (graph != null) {
                            graph.addEdge(new Edge(src, dest, weight));
                        }
                    }
                }
            }
            return graph;
        }
    }
}
