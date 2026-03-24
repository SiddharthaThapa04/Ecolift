//@ts-check
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Keyboard,
} from "react-native";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRide } from "../../context/RideContext";

const LocationDrawerScreen = ({
  isVisible,
  onClose,
  slideAnim,
  opacityAnim,
  shadowAnim,
  currentLocation,
  currentAddress,
  calculateRoute,
  setStartCoords,
  setDestCoords,
  setRideAdress,
}) => {
  const navigation = useNavigation();
  const [startLocation, setStartLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [shouldResetFields, setShouldResetFields] = useState(true);
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const { userData } = useRide();

  useEffect(() => {
    if (!isVisible && shouldResetFields) {
      setStartLocation("");
      setDestination("");
      setStartCoords(null);
      setDestCoords(null);
    }
  }, [isVisible]);

  const navigateToFromLocation = () => {
    // @ts-ignore
    navigation.navigate("LocationFromScreen", {
      onSelectLocation: (location, coords) => {
        setStartLocation(location);
        setRideAdress((p) => ({ ...p, pickup: location }));
        setStartCoords(coords);
      },
      initialLocation: startLocation,
    });
  };

  const navigateToToLocation = () => {
    // @ts-ignore
    navigation.navigate("LocationToScreen", {
      onSelectLocation: (location, coords) => {
        setDestination(location);
        setDestCoords(coords);
        setRideAdress((p) => ({ ...p, dropoff: location }));
      },
      initialLocation: destination,
    });
  };

  const handleSearch = async () => {
    Keyboard.dismiss();
    if (startLocation && destination) {
      setShouldResetFields(false); // prevent reset
      onClose();
      calculateRoute();
      setTimeout(() => {
        setShouldResetFields(true); // allow reset again for next close
      }, 500); // reset the flag after drawer closes
    }
  };

  const handleClose = () => {
    setShouldResetFields(true); // allow reset
    onClose();
  };

  const clearStartLocation = () => {
    setStartLocation("");
    setStartCoords(null);
  };

  const clearDestination = () => {
    setDestination("");
    setDestCoords(null);
  };

  const animatedDrawerStyles = {
    transform: [{ translateY: slideAnim }],
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setOpen(false); // hide picker
    if (event.type !== "dismissed") {
      setDate(currentDate);
    }
  };


  return (
    <Animated.View style={[styles.drawer, animatedDrawerStyles]}>
      <View style={styles.drawerContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Choose Location</Text>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <Ionicons name="close" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        <View style={{}}></View>
        <View style={styles.searchContainer}>
          <TouchableOpacity
            style={styles.inputWrapper}
            onPress={navigateToFromLocation}
            activeOpacity={0.7}
          >
            <MaterialIcons
              name="trip-origin"
              size={20}
              color="#008080"
              style={styles.inputIcon}
            />
            <Text
              style={[styles.input, !startLocation && styles.placeholderText]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {startLocation || "Enter starting point"}
            </Text>
            {startLocation.length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={clearStartLocation}
              >
                <Ionicons name="close-circle" size={20} color="#999" />
              </TouchableOpacity>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.inputWrapper}
            onPress={navigateToToLocation}
            activeOpacity={0.7}
          >
            <MaterialIcons
              name="location-on"
              size={20}
              color="#008080"
              style={styles.inputIcon}
            />
            <Text
              style={[styles.input, !destination && styles.placeholderText]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {destination || "Enter destination"}
            </Text>
            {destination.length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={clearDestination}
              >
                <Ionicons name="close-circle" size={20} color="#999" />
              </TouchableOpacity>
            )}
          </TouchableOpacity>

          {userData.user.isPremium && (
            <View style={{ margin: 10, marginBottom: 12 }}>
              <TouchableOpacity
                style={styles.inputWrapper}
                onPress={() => setOpen(true)}
              >
                <Ionicons name="calendar-outline" size={20} color="#333" />
                <Text style={styles.input}>{date.toDateString()}</Text>
              </TouchableOpacity>

              {open && (
                <DateTimePicker
                  testID="dateTimePicker"
                  value={date}
                  mode="date"
                  display="default"
                  onChange={onChange}
                />
              )}
            </View>
          )}

          <TouchableOpacity
            style={[
              styles.searchButton,
              (!startLocation || !destination) && styles.disabledButton,
            ]}
            onPress={handleSearch}
            disabled={!startLocation || !destination}
          >
            <Text style={styles.searchButtonText}>Find Route</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  drawer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    width: "100%",
    height: "50%",
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
    zIndex: 1000,
  },
  drawerContent: {
    flex: 1,
    paddingTop: 15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  closeButton: {
    padding: 5,
  },
  searchContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 12,
    height: 45,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 45,
    color: "#333",
    fontSize: 15,
    paddingVertical: 10,
  },
  placeholderText: {
    color: "#999",
  },
  clearButton: {
    flexDirection: "row", // side by side
    alignItems: "center", // vertical center
    padding: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  searchButton: {
    backgroundColor: "#008080",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
  },
  disabledButton: {
    backgroundColor: "#aaa",
  },
  searchButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 15,
  },
});

export default LocationDrawerScreen;
