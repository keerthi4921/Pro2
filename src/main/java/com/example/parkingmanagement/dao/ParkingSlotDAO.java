package com.example.parkingmanagement.dao;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import com.example.parkingmanagement.entity.ParkingSlot;
import com.example.parkingmanagement.repository.ParkingSlotRepository;
@Repository
public class ParkingSlotDAO {

    @Autowired
    private ParkingSlotRepository repository;

    public ParkingSlot save(ParkingSlot parkingSlot) {
        return repository.save(parkingSlot);
    }

    public List<ParkingSlot> findAll() {
        return repository.findAll();
    }

    public Optional<ParkingSlot> findById(Long id) {
        return repository.findById(id);
    }

    public ParkingSlot update(Long id, ParkingSlot parkingSlot) {

        ParkingSlot existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Parking slot not found"));

        existing.setSlotNumber(parkingSlot.getSlotNumber());
        existing.setVehicleType(parkingSlot.getVehicleType());
        existing.setParkingFloor(parkingSlot.getParkingFloor());
        existing.setSlotStatus(parkingSlot.getSlotStatus());
        existing.setVehicleNumber(parkingSlot.getVehicleNumber());
        existing.setHourlyRate(parkingSlot.getHourlyRate());

        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}