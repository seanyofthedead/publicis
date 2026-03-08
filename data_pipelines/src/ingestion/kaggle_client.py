from pathlib import Path


class KaggleClient:
    def download_dataset(self, dataset: str, download_dir: Path) -> list[Path]:
        """
        Download and unzip a Kaggle dataset into download_dir.

        Returns the list of extracted CSV files.
        """
        try:
            import kaggle  # type: ignore
        except ImportError as exc:
            raise RuntimeError("kaggle package is not installed") from exc

        download_dir.mkdir(parents=True, exist_ok=True)
        kaggle.api.authenticate()
        kaggle.api.dataset_download_files(dataset, path=str(download_dir), unzip=True, quiet=True)
        return sorted(download_dir.glob("*.csv"))
