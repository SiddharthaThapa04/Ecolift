//@ts-check
import { useEffect, useState } from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";

const RideBookScreenChildRider = ({request, acceptRide, declineRide}) => {
    const [rideAddress, setRideAddress] = useState({
      pickup: "",
      dropoff: "",
    });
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
      if (!request) return;
      const pickUppCoords = request?.pickupLocation.split(",");
      const pickupAddress = await getLocationName(
        pickUppCoords[0],
        pickUppCoords[1]
      );
      const dropoffCoords = request.dropoffLocation.split(",");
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
    }, [request]);
  return (
    <>
      <View style={styles.rideBox} key={request._id}>
        <Text style={styles.rideBoxTitle}>Ride Request</Text>
        <Text style={styles.rideBoxText}>
          Name:{request?.userProfile?.user?.name}
        </Text>
        <Text style={styles.rideBoxText}>
          Location From: {rideAddress?.pickup ?? "Not found"}
        </Text>
        <Text style={styles.rideBoxText}>
          Location To: {rideAddress?.dropoff ?? "Not found"}
        </Text>
        <Text style={styles.rideBoxText}>
          Distance: {request?.distance?.toString()} km
        </Text>
        <Text style={styles.rideBoxText}>
          Fare: Rs:{request?.fare?.toString()}
        </Text>
        {/* request buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.acceptButton}
            onPress={() => acceptRide(request._id)}
          >
            <Text style={styles.buttonText}>Accept</Text>
          </TouchableOpacity>
            <TouchableOpacity
            style={styles.rejectButton}
            onPress={() => declineRide(request._id)}
          >
            <Text style={styles.buttonText}>Decline</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  rideBox: {
    width: "90%",
    backgroundColor: "#e0f7fa",
    borderRadius: 12,
    padding: 20,
    marginTop: 30,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  rideBoxTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
    color: "#00796b",
  },
  rideBoxText: {
    fontSize: 16,
    color: "#004d40",
    marginBottom: 5,
  },
   buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  acceptButton: {
    backgroundColor: "#008080",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginRight: 10,
    flex: 1,
    alignItems: "center",
  },
    buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
   rejectButton: {
    backgroundColor: "red",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    alignItems: "center",
  },
})

export default RideBookScreenChildRider;
