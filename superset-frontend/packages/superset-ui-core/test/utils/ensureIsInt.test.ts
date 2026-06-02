/**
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
import { ensureIsInt } from '@superset-ui/core';

describe('ensureIsInt', () => {
  test('handle inputs correctly', () => {
    expect(ensureIsInt(undefined, 0)).toEqual(0);
    expect(ensureIsInt('abc', 1)).toEqual(1);
    expect(ensureIsInt(undefined)).toEqual(NaN);
    expect(ensureIsInt('abc')).toEqual(NaN);
    expect(ensureIsInt('12.5')).toEqual(NaN);
    expect(ensureIsInt(12)).toEqual(12);
    expect(ensureIsInt(12, 0)).toEqual(12);
  });

  test('rejects non-integer strings and returns default', () => {
    expect(ensureIsInt('12abc', -1)).toEqual(-1);
    expect(ensureIsInt('10px', -1)).toEqual(-1);
    expect(ensureIsInt('3.7', -1)).toEqual(-1);
  });

  test('accepts clean integer strings and whitespace-padded integers', () => {
    expect(ensureIsInt('42', -1)).toEqual(42);
    expect(ensureIsInt('  7  ', -1)).toEqual(7);
  });

  test('preserves existing behavior for non-string inputs', () => {
    expect(ensureIsInt(42, -1)).toEqual(42);
    expect(ensureIsInt(undefined, -1)).toEqual(-1);
    expect(ensureIsInt('', -1)).toEqual(-1);
  });
});
