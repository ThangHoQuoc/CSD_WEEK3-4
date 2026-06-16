package edu.rbl.dataset.export;

import edu.rbl.dataset.model.Edge;

import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class DatasetExporter {
    public void exportToTxt(int vertices, List<Edge> edges, Path outputPath) {
        validateInput(vertices, edges, outputPath);

        try {
            createParentDirectory(outputPath);

            try (BufferedWriter writer = Files.newBufferedWriter(outputPath)) {
                writer.write(vertices + " " + edges.size());
                writer.newLine();
                writer.newLine();

                for (Edge edge : edges) {
                    writer.write(edge.getSource() + " " + edge.getDestination() + " " + edge.getWeight());
                    writer.newLine();
                }
            }
        } catch (IOException exception) {
            throw new IllegalStateException("Failed to export dataset to file: " + outputPath, exception);
        }
    }

    private void validateInput(int vertices, List<Edge> edges, Path outputPath) {
        if (vertices < 0) {
            throw new IllegalArgumentException("Number of vertices cannot be negative.");
        }

        if (edges == null) {
            throw new IllegalArgumentException("Edge list cannot be null.");
        }

        if (outputPath == null) {
            throw new IllegalArgumentException("Output path cannot be null.");
        }
    }

    private void createParentDirectory(Path outputPath) throws IOException {
        Path parentDirectory = outputPath.getParent();

        // A file in the current working directory does not have a parent path.
        if (parentDirectory != null) {
            Files.createDirectories(parentDirectory);
        }
    }
}
