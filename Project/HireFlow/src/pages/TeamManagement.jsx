import React, { useState, useMemo } from 'react';
import { Plus, UserCog, Pencil, Power, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { USER_ROLES, TEAM_STATUSES } from '../data/constants';
import SearchBar from '../components/SearchBar';
import StatusBadge from '../components/StatusBadge';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';

const EMPTY_EMP = {
  name: '',
  email: '',
  role: USER_ROLES.HR_RECRUITER,
  department: 'Engineering Hiring',
  status: 'Active',
  password: 'Password@123',
};

export default function TeamManagement() {
  const {
    employees,
    activeCompany,
    currentUser,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmp, setEditingEmp] = useState(null);
  const [deletingEmp, setDeletingEmp] = useState(null);
  const [form, setForm] = useState(EMPTY_EMP);
  const [errors, setErrors] = useState({});

  const filteredEmployees = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return employees.filter(
      (emp) =>
        !q ||
        emp.name.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q) ||
        emp.role.toLowerCase().includes(q)
    );
  }, [employees, searchQuery]);

  function openAdd() {
    setEditingEmp(null);
    setForm(EMPTY_EMP);
    setErrors({});
    setModalOpen(true);
  }

  function openEdit(emp) {
    setEditingEmp(emp);
    setForm({
      name: emp.name,
      email: emp.email,
      role: emp.role,
      department: emp.department,
      status: emp.status,
      password: emp.password || 'Password@123',
    });
    setErrors({});
    setModalOpen(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Valid email is required.';
    }
    if (!form.department.trim()) nextErrors.department = 'Department is required.';

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    if (editingEmp) {
      const res = updateEmployee(editingEmp.id, {
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        department: form.department.trim(),
        status: form.status,
      });
      if (res?.ok !== false) setModalOpen(false);
    } else {
      const res = addEmployee(form);
      if (res.ok) setModalOpen(false);
    }
  }

  return (
    <div className="hf-page-stack">
      <div className="hf-page-actions-bar">
        <div className="hf-summary-pills">
          <span className="hf-summary-pill">
            <strong>{employees.length}</strong> HR members in{' '}
            <strong>{activeCompany?.name}</strong>
          </span>
          <span className="hf-summary-pill">
            <strong>{employees.filter((e) => e.status === 'Active').length}</strong>{' '}
            Active
          </span>
        </div>

        <button type="button" className="hf-btn hf-btn-primary" onClick={openAdd}>
          <Plus size={16} /> Add HR Employee
        </button>
      </div>

      <div className="hf-card">
        <div className="hf-toolbar">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search HR team by name, email, role, or department..."
            ariaLabel="Search HR employees"
            className="hf-toolbar-search"
          />
        </div>

        {filteredEmployees.length === 0 ? (
          <EmptyState
            icon={UserCog}
            title="No team members found"
            description="Add HR recruiters or admins to collaborate inside this company workspace."
            actionLabel="Add HR Employee"
            onAction={openAdd}
          />
        ) : (
          <div className="hf-table-wrap">
            <table className="hf-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th className="hf-th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((emp) => {
                  const isSelf = emp.id === currentUser?.id;
                  return (
                    <tr key={emp.id}>
                      <td className="hf-font-medium">
                        {emp.name} {isSelf && <span className="hf-mono-pill">You</span>}
                      </td>
                      <td>{emp.email}</td>
                      <td>
                        <span className="hf-skill-chip">{emp.role}</span>
                      </td>
                      <td>{emp.department}</td>
                      <td>
                        <StatusBadge status={emp.status} />
                      </td>
                      <td>
                        <div className="hf-row-actions">
                          <button
                            type="button"
                            className="hf-action-btn"
                            onClick={() => openEdit(emp)}
                            title="Edit team member"
                            aria-label={`Edit ${emp.name}`}
                          >
                            <Pencil size={15} />
                          </button>
                          {!isSelf && (
                            <>
                              <button
                                type="button"
                                className="hf-action-btn"
                                onClick={() =>
                                  updateEmployee(emp.id, {
                                    status:
                                      emp.status === 'Active' ? 'Inactive' : 'Active',
                                  })
                                }
                                title={
                                  emp.status === 'Active'
                                    ? 'Deactivate account'
                                    : 'Activate account'
                                }
                                aria-label={`Toggle status for ${emp.name}`}
                              >
                                <Power size={15} />
                              </button>
                              <button
                                type="button"
                                className="hf-action-btn hf-action-danger"
                                onClick={() => setDeletingEmp(emp)}
                                title="Remove team member"
                                aria-label={`Remove ${emp.name}`}
                              >
                                <Trash2 size={15} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div
          className="hf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-modal-title"
        >
          <div className="hf-modal hf-modal-sm">
            <div className="hf-modal-header">
              <div>
                <h3 id="team-modal-title">
                  {editingEmp ? 'Edit HR Team Member' : 'Add HR Team Member'}
                </h3>
                <p className="hf-modal-subtitle">
                  Assigned to {activeCompany?.name} workspace.
                </p>
              </div>
              <button
                type="button"
                className="hf-icon-btn"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="hf-modal-body hf-settings-form">
                <div className="hf-field">
                  <label htmlFor="emp-name">
                    Full Name <span className="hf-req">*</span>
                  </label>
                  <input
                    id="emp-name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className={errors.name ? 'hf-input-error' : ''}
                  />
                  {errors.name && (
                    <span className="hf-error-msg">{errors.name}</span>
                  )}
                </div>

                <div className="hf-field">
                  <label htmlFor="emp-email">
                    Work Email <span className="hf-req">*</span>
                  </label>
                  <input
                    id="emp-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, email: e.target.value }));
                      if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                    }}
                    className={errors.email ? 'hf-input-error' : ''}
                  />
                  {errors.email && (
                    <span className="hf-error-msg">{errors.email}</span>
                  )}
                </div>

                <div className="hf-field">
                  <label htmlFor="emp-role">Role</label>
                  <select
                    id="emp-role"
                    value={form.role}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, role: e.target.value }))
                    }
                  >
                    <option value={USER_ROLES.COMPANY_ADMIN}>
                      {USER_ROLES.COMPANY_ADMIN}
                    </option>
                    <option value={USER_ROLES.HR_RECRUITER}>
                      {USER_ROLES.HR_RECRUITER}
                    </option>
                  </select>
                </div>

                <div className="hf-field">
                  <label htmlFor="emp-dept">
                    Department <span className="hf-req">*</span>
                  </label>
                  <input
                    id="emp-dept"
                    type="text"
                    value={form.department}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, department: e.target.value }))
                    }
                    className={errors.department ? 'hf-input-error' : ''}
                  />
                  {errors.department && (
                    <span className="hf-error-msg">{errors.department}</span>
                  )}
                </div>

                <div className="hf-field">
                  <label htmlFor="emp-status">Account Status</label>
                  <select
                    id="emp-status"
                    value={form.status}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, status: e.target.value }))
                    }
                  >
                    {TEAM_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="hf-modal-footer">
                <button
                  type="button"
                  className="hf-btn hf-btn-secondary"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="hf-btn hf-btn-primary">
                  {editingEmp ? 'Save Changes' : 'Add Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(deletingEmp)}
        title="Remove Team Member"
        message={
          deletingEmp
            ? `Remove ${deletingEmp.name} (${deletingEmp.email}) from ${activeCompany?.name}? They will no longer be able to sign into this demo workspace.`
            : ''
        }
        confirmText="Remove Member"
        onConfirm={() => {
          if (deletingEmp) {
            deleteEmployee(deletingEmp.id);
            setDeletingEmp(null);
          }
        }}
        onCancel={() => setDeletingEmp(null)}
      />
    </div>
  );
}
