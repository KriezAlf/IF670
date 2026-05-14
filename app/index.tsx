import * as Location from "expo-location";
import React, { useState } from "react";
import { Button, Dimensions, StyleSheet, Text, View } from "react-native";
import MapView, { MapPressEvent, Marker, MarkerDragStartEndEvent, Region, UrlTile } from "react-native-maps";

type Coordinates = {
    latitude: number;
    longitude: number;
};

const { height } = Dimensions.get("window");

export default function App() {
    const [location, setLocation] = useState<Coordinates | null>(null);

    // async function to get the user's current location
    const getLocation = async (): Promise<void> => {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
            alert("Permission denied! Please allow location access.");
            return;
        }

        const loc = await Location.getCurrentPositionAsync({});
        setLocation({
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
        });
    };

    const handleMapPress = (event: MapPressEvent) => {
        setLocation(event.nativeEvent.coordinate);
    };

    const handleMarkerDragEnd = (event: MarkerDragStartEndEvent) => {
        setLocation(event.nativeEvent.coordinate);
    };

    // Define the region for the map based on the user's location
    const region: Region | undefined = location
        ? {
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
        }
        : undefined;

    return (
        <View style={styles.container}>
            {!location ? (
                <Button title="Get Geo Location" onPress={getLocation} />
            ) : (
                <>
                    <MapView style={styles.map} initialRegion={region} onPress={handleMapPress}>
                        {/* OpenStreetMap Tile */}
                        <UrlTile
                            urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        {/* Marker */}
                        <Marker coordinate={location} title="My Location" draggable onDragEnd={handleMarkerDragEnd} />
                    </MapView>

                    <View style={styles.info}>
                        <Text>Latitude: {location.latitude}</Text>
                        <Text>Longitude: {location.longitude}</Text>

                        <Button title="Refresh Location" onPress={getLocation} />
                    </View>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    map: {
        height: height * 0.5,
        width: "100%",
    },
    info: {
        flex: 1,
        padding: 16,
        backgroundColor: "#fff",
    },
});