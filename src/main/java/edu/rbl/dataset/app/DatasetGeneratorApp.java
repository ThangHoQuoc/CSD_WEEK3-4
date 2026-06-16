package edu.rbl.dataset.app;

import edu.rbl.dataset.service.DatasetGeneratorService;

public class DatasetGeneratorApp {
    public static void main(String[] args) {
        DatasetGeneratorService service = new DatasetGeneratorService();
        service.generateAllDatasets();
    }
}
