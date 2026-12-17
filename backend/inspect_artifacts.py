
import joblib
from pathlib import Path

MODEL_DIR = Path("models")

for file_path in MODEL_DIR.iterdir():

    if file_path.suffix not in [".pkl", ".joblib"]:
        continue

    print("\n" + "=" * 50)
    print("FILE:", file_path.name)

    artifact = joblib.load(file_path)

    print("TYPE:", type(artifact))

    if hasattr(artifact, "n_features_in_"):
        print("Number of features:", artifact.n_features_in_)

    if hasattr(artifact, "feature_names_in_"):
        print("Feature names:", artifact.feature_names_in_)

    if hasattr(artifact, "classes_"):
        print("Classes:", artifact.classes_)

    if hasattr(artifact, "mean_"):
        print("Scaler mean:", artifact.mean_)

    if hasattr(artifact, "scale_"):
        print("Scaler scale:", artifact.scale_)

    if isinstance(artifact, (list, tuple)):
        print("Contents:", artifact)

    if hasattr(artifact, "tolist"):
        print("Contents:", artifact.tolist())

    print("=" * 50)
