import { useDispatch, useSelector } from "react-redux";
import * as React from "react";
import { cancelRequest } from "../../../../../api/api";
import { useSearchParams } from "react-router-dom";
import {
  getReferenceBankAccounts,
  getAllRefBankAccounts,
} from "../actions/ReferenceActions";
import moment from "moment";
import { Constants } from "../../../../../reducer/Contants";
const RefBankAccountsHooks = (props) => {
  const dispatch = useDispatch();
  const account_details = useSelector(
    (state) => state.AuthenticationReducer.account_details
  );
  const refresh = useSelector((state) => state.ReferenceReducer.refresh);
  const selected_ref = useSelector(
    (state) => state.ReferenceReducer.selected_ref
  );
  const dataList = useSelector((state) => state.ReferenceReducer.dataList);
  const dataListCount = useSelector(
    (state) => state.ReferenceReducer.dataListCount
  );
  const columns = [
    { id: "code", label: "Code", align: "left" },
    { id: "description", label: "Description", align: "left" },
    { id: "type", label: "Type", align: "left" },
    { id: "bank_account_number", label: "Bank Accont Number", align: "left" },
    { id: "prefix", label: "Prefix (Document Prefix)", align: "left" },
    {
      id: "status",
      label: "Status",
      align: "left",
      format: (value) => (Number(value) === 1 ? "ACTIVE" : "INACTIVE"),
    },
  ];
  const [state, setState] = React.useState({
    debounceTimer: null,
    debounceDelay: 2000,
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const page = searchParams.get("p") != null ? searchParams.get("p") : 1;
  const rowsPerPage =
    searchParams.get("l") != null ? searchParams.get("l") : 10;
  const search =
    searchParams.get("q") != null ? String(searchParams.get("q")) : "";
  const filterQuery =
    searchParams.get("f") != null ? String(searchParams.get("f")) : "";
  const updateModal = useSelector(
    (state) => state.ReferenceReducer.updateModal
  );
  const onChangeSearch = (event) => {
    // SEARCH DATA
    const search = event.target.value;
    setSearchParams({
      q: search,
      p: "1",
      l: String(rowsPerPage),
      f: filterQuery,
    });
  };
  const getListParam = () => {
    const data = {
      p: page == null ? 1 : page,
      q: search,
      l: rowsPerPage,
      f: filterQuery,
    };
    return data;
  };
  const onChangeFilter = (date) => {
    const filter = date;
    setSearchParams({
      q: search,
      p: "1",
      l: String(rowsPerPage),
      f: filter,
    });
  };
  const handleChangePage = (event, page) => {
    setSearchParams({
      q: search,
      p: page,
      l: String(rowsPerPage),
      f: filterQuery,
    });
  };
  const handleChangeRowsPerPage = (event) => {
    dispatch({
      type: Constants.ACTION_REFERENCE,
      payload: {
        rowsPerPage: event.target.value,
      },
    });
  };
  const getRefCurrencies = async () => {
    try {
      const data = getListParam();
      await dispatch(getReferenceBankAccounts(data));
    } catch (error) {
      await console.error(error);
    }
  };
  React.useEffect(() => {
    props.initialize({
      added_by: account_details?.code,
      modified_by: account_details?.code,
      status: true,
    });
    return () => cancelRequest();
  }, [refresh]);

  React.useEffect(() => {
    getRefCurrencies();
    return () => cancelRequest();
  }, [refresh, filterQuery, search, page]);

  const getAllCurrencies = async () => {
    try {
      await dispatch(getAllCurrencies());
    } catch (error) {
      await console.error(error);
    }
  };
  const onClickOpenUpdateModal = () => {
    dispatch({
      type: Constants.ACTION_REFERENCE,
      payload: {
        updateModal: true,
      },
    });
  };
  const onClickCloseUpdateModal = () => {
    dispatch({
      type: Constants.ACTION_REFERENCE,
      payload: {
        updateModal: false,
      },
    });
  };
  const onSelectItem = (data) => {
    dispatch({
      type: Constants.ACTION_REFERENCE,
      payload: {
        selected_ref: data,
        updateModal: true,
      },
    });
  };
  return {
    account_details,
    search,
    page,
    dataList,
    dataListCount,
    columns,
    rowsPerPage,
    updateModal,
    selected_ref,
    onChangeSearch,
    getListParam,
    onChangeFilter,
    handleChangePage,
    handleChangeRowsPerPage,
    getAllCurrencies,
    onClickOpenUpdateModal,
    onClickCloseUpdateModal,
    onSelectItem,
  };
};

export default RefBankAccountsHooks;
