import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { InputSwitch } from "primereact/inputswitch";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Toast } from "primereact/toast";
import { ProgressSpinner } from "primereact/progressspinner";
import apiBaseUrl from "../api_config";
import axios from "axios";

const Rules = () => {
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(true);
  const [rule, setRule] = useState({
    time_limit_type: "week",
    time_limit_value: 1,
    always_allow_current_week: true,
    manager_can_override: false,
  });
  const toast = React.useRef(null);

  //GET RULES AND STOP SPINNER
  useEffect(() => {
    const fetchRule = async () => {
      try {
        const response = await axios.get(`${apiBaseUrl}/rules`, {timeout: 5000});
        setRule(response.data);
      } catch (err) {
        toast.current.show({
          severity: "error",
          summary: "Error",
          detail: "Failed to fetch rule settings",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchRule();
  }, [user.uuid]);

  //UPDATE RULES
  const handleUpdate = async () => {
    try {
      await axios.patch(
        `${apiBaseUrl}/rules`,
        {
          time_limit_type: rule.time_limit_type,
          time_limit_value: rule.time_limit_value,
          always_allow_current_week: rule.always_allow_current_week,
          manager_can_override: rule.manager_can_override,
        },
        
      );
      toast.current.show({
        severity: "success",
        summary: "Success",
        detail: "Rules updated successfully",
      });
    } catch (err) {
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Failed to update rules",
      });
    }
  };

  if (loading)
    return (
      <div className="flex justify-content-center align-items-center h-screen">
        <ProgressSpinner />
      </div>
    );

  return (
    <div className="p-4">
      <Toast ref={toast} />
      <h2 className="mb-4">Timesheet Rules</h2>

      <Card title="Edit Rules" className="p-fluid shadow-2">
        {/* TIME LIMIT TYPE */}
        <div className="field mb-4">
          <label htmlFor="time_limit_type" className="font-bold block mb-2">
            Time Limit Type
          </label>
          <Dropdown
            id="time_limit_type"
            value={rule.time_limit_type}
            options={[
              { label: "Weeks", value: "week" },
              { label: "Months", value: "month" },
            ]}
            onChange={(e) =>
              setRule((prev) => ({ ...prev, time_limit_type: e.value }))
            }
          />
        </div>

        {/* TIME LIMIT VALUE*/}
        <div className="field mb-4">
          <label htmlFor="time_limit_value" className="font-bold block mb-2">
            Time Limit Value
          </label>
          <InputNumber
            id="time_limit_value"
            value={rule.time_limit_value}
            onValueChange={(e) =>
              setRule((prev) => ({ ...prev, time_limit_value: e.value }))
            }
            min={1}
          />
          <small className="text-500">
            Example: “2” means current + 1 previous {rule.time_limit_type}.
          </small>
        </div>

        {/* ALWAYS ALLOW CURRENT WEEK */}
        <div className="field mb-4 flex align-items-center gap-2">
          <label htmlFor="always_allow_current_week" className="font-bold">
            Always allow current week
          </label>
          <InputSwitch
            checked={rule.always_allow_current_week}
            onChange={(e) =>
              setRule((prev) => ({
                ...prev,
                always_allow_current_week: e.value,
              }))
            }
          />
        </div>

        {/* MANAGER CAN OVERIDE RULES */}
        <div className="field mb-4 flex align-items-center gap-2">
          <label htmlFor="manager_can_override" className="font-bold">
            Manager can override rules
          </label>
          <InputSwitch
            checked={rule.manager_can_override}
            onChange={(e) =>
              setRule((prev) => ({ ...prev, manager_can_override: e.value }))
            }
          />
        </div>

        {/* Save button */}
        {user.role === "admin" ? (
          <Button
            label="Save Changes"
            icon="pi pi-save"
            onClick={handleUpdate}
            className="p-button-success"
          />
        ) : (
          <p className="text-red-500 mt-3">
            Only admins can update the rules.
          </p>
        )}
      </Card>
    </div>
  );
};

export default Rules;
