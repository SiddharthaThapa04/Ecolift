//@ts-check
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const RideOngoingBanner = ({
  rideDetails,
  onClose,
  pickupLocation,
  dropoffLocation,
  fare,
  freeRidesRemaining,
}) => {
  const [rideAddress, setRideAddress] = useState({
    pickup: "",
    dropoff: "",
  });
  // const getLocationName = async (latitude, longitude) => {
  //   try {
  //     const response = await fetch(
  //       `https://router.project-osrm.org/nearest/v1/driving/${longitude},${latitude}`
  //     );
  //     const data = await response.json();

  //     if (
  //       data.waypoints &&
  //       data.waypoints.length > 0 &&
  //       data.waypoints[0].name
  //     ) {
  //       return data.waypoints[0].name;
  //     } else {
  //       return "Address not found";
  //     }
  //   } catch (error) {
  //     console.error("Error fetching address:", error);
  //     return "Error fetching address";
  //   }
  // };

  const getLocationName = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyDc4dFNDDhYiOuoAE7YgCu9722UMqHf6bE`
      );
      const data = await response.json();

      if (data.status === "OK" && data.results.length > 0) {
        return data.results[0].formatted_address;
      } else {
        return "Address not found";
      }
    } catch (error) {
      console.error("Error fetching address:", error);
      return "Error fetching address";
    }
  };

  const fetchAddresses = async () => {
    if (!rideDetails) return;
    const pickUppCoords = pickupLocation.split(",");
    const pickupAddress = await getLocationName(
      pickUppCoords[0],
      pickUppCoords[1]
    );
    const dropoffCoords = dropoffLocation.split(",");
    const dropAddress = await getLocationName(
      dropoffCoords[0],
      dropoffCoords[1]
    );
    if (pickupAddress && dropAddress) {
      setRideAddress((p) => ({
        ...p,
        pickup: pickupAddress,
        dropoff: dropAddress,
      }));
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, [pickupLocation, dropoffLocation]);

  if (!rideDetails) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚗 Ride Ongoing</Text>

      <Text style={styles.label}>Rider:</Text>
      <Text style={styles.value}>{rideDetails?.driver?.user?.name}</Text>
      <Text style={styles.label}>Phone number:</Text>
      <Text style={styles.value}>{rideDetails?.driver?.user?.phonenumber}</Text>
      <Text style={styles.label}>Vehicle Type:</Text>
      <Text style={styles.value}>{rideDetails?.driver?.vehicleDetails}</Text>

      <Text style={styles.label}>Pickup:</Text>
      <Text style={styles.value}>{rideAddress.pickup || pickupLocation}</Text>

      <Text style={styles.label}>Dropoff:</Text>
      <Text style={styles.value}>{rideAddress.dropoff || dropoffLocation}</Text>

      <Text style={styles.label}>Fare:</Text>
      <Text style={styles.value}>
        ${fare || "N/A"} {freeRidesRemaining > 0 && "(Free)"}
      </Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
          <Text style={styles.buttonText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RideOngoingBanner;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 80,
    left: 60,
    right: 0,
    backgroundColor: "#fff",
    paddingTop: 20, // to accommodate status bar
    padding: 20,
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    elevation: 10,
    width: 300,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  label: {
    fontWeight: "600",
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    color: "#444",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  completeButton: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
  },
  cancelButton: {
    backgroundColor: "#f44336",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginLeft: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
});
