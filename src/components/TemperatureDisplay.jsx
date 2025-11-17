function TemperatureDisplay({ temp }) {
    let message = "";

    if (temp > 30) {
        message = "Hot";
    } else if (temp < 15) {
        message = "Cold";
    } else {
        message = "Normal";
    }
    return (
        <div style={styles.container}>
            <h2>Temperature: {temp}°C</h2>
            <p style={styles.message}>{message}</p>
        </div>
    );
}

const styles = {
    container: {
        padding: "20px",
        width: "250px",
        margin: "20px auto",
        border: "2px solid #444",
        borderRadius: "10px",
        textAlign: "center",
        backgroundColor: "#f9f9f9",
    },
    message: {
        fontSize: "22px",
        fontWeight: "bold",
    },
};
export default TemperatureDisplay;