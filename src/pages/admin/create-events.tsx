import React, { useCallback, useMemo, memo } from "react";
import { Avatar } from "primereact/avatar";
import { Drawer } from "@mui/material";
import "../../styles/createEvent/create-event.css";
import "../../styles/create-student/createstudent.css";
const eventTypes = ["Technical", "Cultural", "Sports", "Workshop", "Seminar"];

interface CreateEventProps {
  visible: boolean;
  setVisible: (value: boolean) => void;
  setEvent: React.Dispatch<React.SetStateAction<EventFormData>>;
  event: EventFormData;
  clearState: () => void;
  registerOrUpdateById: (event:any) => Promise<void>;
}

export interface EventFormData {
  id: string;
  eventName: string;
  eventType: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  department: string;
  organizationName: string;
  contactEmail: string;
  contactNumber: string;
  maxParticipants: string;
  registrationFee: string;
  status: string;
}

const CreateEventForm = memo(
  ({
    visible,

    setEvent,
    event,
    clearState,
    registerOrUpdateById,
  }: CreateEventProps) => {
    const handleChange = useCallback((e: any) => {
      const { name, value } = e.target;
      setEvent((prev) => ({ ...prev, [name]: value }));
    }, []);

    const headerElement = useMemo(
      () => (
        <div className="inline-flex align-items-center justify-content-center gap-2">
          <Avatar
            image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
            shape="circle"
          />
          <span className="font-bold white-space-nowrap">
            Create New College Event
          </span>
        </div>
      ),
      [],
    );

    return (
      <Drawer
        anchor="right"
        open={visible}
        onClose={clearState}
        PaperProps={{ className: "evd-paper" }}
      >
        <form className="evd" onSubmit={registerOrUpdateById} noValidate>
          {/* Header */}
          <header className="evd-head">
            <div className="evd-head__title">{headerElement}</div>
            <button
              type="button"
              className="evd-close"
              onClick={clearState}
              aria-label="Close"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                aria-hidden="true"
              >
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </header>

          <div className="evd-body">
            {/* Basics */}
            <fieldset className="evd-group">
              <legend className="evd-group__title">Event details</legend>

              <div className="evd-field">
                <label htmlFor="eventName">Event name</label>
                <input
                  id="eventName"
                  name="eventName"
                  type="text"
                  placeholder="e.g. Annual Tech Symposium"
                  value={event.eventName}
                  onChange={handleChange}
                />
              </div>

              <div className="evd-row">
                <div className="evd-field">
                  <label htmlFor="eventType">Event type</label>
                  <div className="evd-select">
                    <select
                      id="eventType"
                      name="eventType"
                      value={event.eventType}
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        Choose a type
                      </option>
                      {eventTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="evd-field">
                  <label htmlFor="department">Department</label>
                  <input
                    id="department"
                    name="department"
                    type="text"
                    placeholder="e.g. Computer Science"
                    value={event.department}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="evd-field">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  placeholder="What should attendees know?"
                  value={event.description}
                  onChange={handleChange}
                />
              </div>
            </fieldset>

            {/* Schedule */}
            <fieldset className="evd-group">
              <legend className="evd-group__title">When</legend>

              <div className="evd-row evd-row--3">
                <div className="evd-field">
                  <label htmlFor="date">Date</label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={event.date}
                    onChange={handleChange}
                  />
                </div>
                <div className="evd-field">
                  <label htmlFor="startTime">Starts</label>
                  <input
                    id="startTime"
                    name="startTime"
                    type="time"
                    value={event.startTime}
                    onChange={handleChange}
                  />
                </div>
                <div className="evd-field">
                  <label htmlFor="endTime">Ends</label>
                  <input
                    id="endTime"
                    name="endTime"
                    type="time"
                    value={event.endTime}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </fieldset>

            {/* Venue & organizer */}
            <fieldset className="evd-group">
              <legend className="evd-group__title">Where and who</legend>

              <div className="evd-row">
                <div className="evd-field">
                  <label htmlFor="venue">Venue</label>
                  <input
                    id="venue"
                    name="venue"
                    type="text"
                    placeholder="e.g. Main Auditorium"
                    value={event.venue}
                    onChange={handleChange}
                  />
                </div>
                <div className="evd-field">
                  <label htmlFor="organizationName">Organizer name</label>
                  <input
                    id="organizationName"
                    name="organizationName"
                    type="text"
                    value={event.organizationName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="evd-row">
                <div className="evd-field">
                  <label htmlFor="contactEmail">Contact email</label>
                  <input
                    id="contactEmail"
                    name="contactEmail"
                    type="email"
                    inputMode="email"
                    placeholder="name@college.edu"
                    value={event.contactEmail}
                    onChange={handleChange}
                  />
                </div>
                <div className="evd-field">
                  <label htmlFor="contactNumber">Contact number</label>
                  <input
                    id="contactNumber"
                    name="contactNumber"
                    type="tel"
                    inputMode="tel"
                    placeholder="98765 43210"
                    value={event.contactNumber}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </fieldset>

            {/* Capacity & fee */}
            <fieldset className="evd-group">
              <legend className="evd-group__title">Seats and fee</legend>

              <div className="evd-row">
                <div className="evd-field">
                  <label htmlFor="maxParticipants">Max participants</label>
                  <input
                    id="maxParticipants"
                    name="maxParticipants"
                    type="number"
                    min="0"
                    placeholder="100"
                    value={event.maxParticipants}
                    onChange={handleChange}
                  />
                </div>
                <div className="evd-field">
                  <label htmlFor="registrationFee">Registration fee</label>
                  <div className="evd-affix">
                    <span className="evd-affix__sign" aria-hidden="true">
                      ₹
                    </span>
                    <input
                      id="registrationFee"
                      name="registrationFee"
                      type="number"
                      min="0"
                      placeholder="0 for free"
                      value={event.registrationFee}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            </fieldset>
          </div>

          {/* Footer */}
          <footer className="evd-foot">
            <button
              type="button"
              className="evd-btn evd-btn--ghost"
              onClick={clearState}
            >
              Cancel
            </button>
            <button type="submit" className="evd-btn evd-btn--solid">
              Register event
            </button>
          </footer>
        </form>
      </Drawer>
    );
  },
);

export default CreateEventForm;
