package com.example.parkingmanagement.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.parkingmanagement.dao.ParkingSlotDAO;
import com.example.parkingmanagement.entity.ParkingSlot;

@Service
public class ParkingSlotService {

    @Autowired
    private ParkingSlotDAO dao;

    public ParkingSlot save(ParkingSlot parkingSlot) {
        return dao.save(parkingSlot);
    }

    public List<ParkingSlot> getAll() {
        return dao.findAll();
    }

    public ParkingSlot getById(Long id) {
        return dao.findById(id)
                .orElseThrow(() -> new RuntimeException("Parking slot not found"));
    }

    public ParkingSlot update(Long id, ParkingSlot parkingSlot) {
        return dao.update(id, parkingSlot);
    }

    public void delete(Long id) {
        dao.delete(id);
    }
}