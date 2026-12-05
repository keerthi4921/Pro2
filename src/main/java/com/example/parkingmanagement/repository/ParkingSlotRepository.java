package com.example.parkingmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.parkingmanagement.entity.ParkingSlot;

public interface ParkingSlotRepository extends JpaRepository<ParkingSlot,Long> {

}