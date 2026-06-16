package edu.rbl.dataset.export;

import edu.rbl.dataset.model.Graph;

import java.nio.file.Path;

public interface GraphExporter {
    void export(Graph graph, Path outputPath);
}
