import { CameraView, useCameraPermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import { useRef, useState } from "react";
import { Button, Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState<string | null>(null);

  const cameraRef = useRef<CameraView | null>(null);

  // -------------------------
  // LOADING
  // -------------------------
  if (!permission) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Loading permissions...</Text>
      </View>
    );
  }

  // -------------------------
  // REQUEST BUTTON STATE
  // -------------------------
  if (!permission.granted) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Camera permission required</Text>
        <Button title="Grant Permission" onPress={requestPermission} />
      </View>
    );
  }

  const takePicture = async () => {
    if (!cameraRef.current) return;

    const result = await cameraRef.current.takePictureAsync();
    setPhoto(result.uri);
  };

  const savePhoto = async () => {
  console.log("Save pressed");

  if (!photo) {
    console.log("No photo found");
    return;
  }

  try {
    const { status } = await MediaLibrary.requestPermissionsAsync();
    console.log("Permission:", status);

    if (status !== "granted") {
      alert("Permission required");
      return;
    }

    const asset = await MediaLibrary.createAssetAsync(photo);
    console.log("Saved asset:", asset);

    alert("Photo saved!");
  } catch (err) {
    console.error("Error saving photo:", err);
  }
};

  const retake = () => setPhoto(null);

  return (
    <View style={{ flex: 1 }}>
      {!photo ? (
        <CameraView style={{ flex: 1 }} ref={cameraRef} />
      ) : (
        <Image source={{ uri: photo }} style={{ flex: 1 }} />
      )}

      {!photo && ( 
        <Pressable style={styles.photoButton} onPress={takePicture}>
            <Text style={styles.buttonText}>Take Picture</Text>
        </Pressable>)}

      {photo && (
        <>
          <Pressable style={styles.actionButton} onPress={savePhoto}>
            <Text style={styles.buttonText}>Save Photo</Text>
          </Pressable>
          <Pressable style={styles.actionButton} onPress={retake}>
            <Text style={styles.buttonText}>Retake Photo</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  photoButton: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: 40,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'blue',
  },
  actionButton: {
    height: 75,
    backgroundColor: 'blue',
    borderWidth: 2,
    borderColor: 'white',
  },
  buttonText: {
    margin: 'auto',
    textAlign: 'center',
    color: 'white',
    fontSize: 24,
  }
})
