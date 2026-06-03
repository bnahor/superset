/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import { validatePositiveNumber } from '@superset-ui/core';
import './setup';

test('validatePositiveNumber returns the warning message if invalid', () => {
  expect(validatePositiveNumber(0)).toBeTruthy();
  expect(validatePositiveNumber(-1)).toBeTruthy();
  expect(validatePositiveNumber('abc')).toBeTruthy();
  expect(validatePositiveNumber(undefined)).toBeTruthy();
  expect(validatePositiveNumber('')).toBeTruthy();
  expect(validatePositiveNumber('-3')).toBeTruthy();
});

test('validatePositiveNumber returns false if the input is valid', () => {
  expect(validatePositiveNumber(1)).toBeFalsy();
  expect(validatePositiveNumber(2.5)).toBeFalsy();
  expect(validatePositiveNumber('5')).toBeFalsy();
  expect(validatePositiveNumber('  7 ')).toBeFalsy();
});
